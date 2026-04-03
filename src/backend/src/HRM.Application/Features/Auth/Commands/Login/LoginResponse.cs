namespace HRM.Application.Features.Auth.Commands.Login;

public sealed record LoginResponse(
    string AccessToken,
    string RefreshToken,
    DateTimeOffset ExpiresAt,
    LoginUserInfo User);

public sealed record LoginUserInfo(
    Guid Id,
    string UserName,
    string FullName,
    string Email,
    IList<string> Roles);
