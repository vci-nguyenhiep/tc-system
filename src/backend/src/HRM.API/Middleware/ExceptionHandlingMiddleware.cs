using System.Net;
using System.Text.Json;
using FluentValidation;
using HRM.Domain.Exceptions;

namespace HRM.API.Middleware;

public sealed class ExceptionHandlingMiddleware(
    RequestDelegate next,
    ILogger<ExceptionHandlingMiddleware> logger)
{
    private static readonly JsonSerializerOptions JsonOptions = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase
    };

    public async Task InvokeAsync(HttpContext context)
    {
        try
        {
            await next(context);
        }
        catch (Exception ex)
        {
            await HandleExceptionAsync(context, ex);
        }
    }

    private async Task HandleExceptionAsync(HttpContext context, Exception exception)
    {
        var (statusCode, response) = exception switch
        {
            ValidationException validationEx => (
                HttpStatusCode.BadRequest,
                new ApiErrorResponse(
                    "Validation Failed",
                    validationEx.Errors.Select(e => e.ErrorMessage).ToArray())),

            NotFoundException => (
                HttpStatusCode.NotFound,
                new ApiErrorResponse(exception.Message)),

            ConflictException => (
                HttpStatusCode.Conflict,
                new ApiErrorResponse(exception.Message)),

            ForbiddenException => (
                HttpStatusCode.Forbidden,
                new ApiErrorResponse(exception.Message)),

            UnauthorizedAccessException => (
                HttpStatusCode.Unauthorized,
                new ApiErrorResponse("Unauthorized")),

            _ => (
                HttpStatusCode.InternalServerError,
                new ApiErrorResponse("An unexpected error occurred."))
        };

        if (statusCode == HttpStatusCode.InternalServerError)
            logger.LogError(exception, "Unhandled exception: {Message}", exception.Message);
        else
            logger.LogWarning(exception, "Handled exception: {Message}", exception.Message);

        context.Response.ContentType = "application/json";
        context.Response.StatusCode = (int)statusCode;

        await context.Response.WriteAsync(
            JsonSerializer.Serialize(response, JsonOptions));
    }
}

public sealed record ApiErrorResponse(string Message, string[]? Errors = null)
{
    public bool Succeeded => false;
}
