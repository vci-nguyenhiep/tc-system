namespace HRM.Application.Features.Auth.Queries.GetCurrentUser;

public sealed record CurrentUserResponse(
    Guid Id,
    string UserName,
    string FullName,
    string Email,
    IList<string> Roles,
    IList<string> Permissions);
