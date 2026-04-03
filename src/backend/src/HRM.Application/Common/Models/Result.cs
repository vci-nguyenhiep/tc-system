namespace HRM.Application.Common.Models;

public class Result
{
    protected Result(bool succeeded, string? message, IEnumerable<string>? errors)
    {
        Succeeded = succeeded;
        Message = message;
        Errors = errors?.ToArray() ?? [];
    }

    public bool Succeeded { get; }

    public string? Message { get; }

    public string[] Errors { get; }

    public static Result Success(string? message = null) => new(true, message, null);

    public static Result Failure(params string[] errors) => new(false, null, errors);

    public static Result Failure(string message, params string[] errors) => new(false, message, errors);
}

public class Result<T> : Result
{
    private Result(bool succeeded, T? data, string? message, IEnumerable<string>? errors)
        : base(succeeded, message, errors)
    {
        Data = data;
    }

    public T? Data { get; }

    public static Result<T> Success(T data, string? message = null) => new(true, data, message, null);

    public new static Result<T> Failure(params string[] errors) => new(false, default, null, errors);

    public new static Result<T> Failure(string message, params string[] errors) => new(false, default, message, errors);
}
