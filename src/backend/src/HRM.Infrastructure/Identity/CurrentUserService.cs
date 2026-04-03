using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using HRM.Application.Common.Interfaces;
using Microsoft.AspNetCore.Http;

namespace HRM.Infrastructure.Identity;

public sealed class CurrentUserService(IHttpContextAccessor httpContextAccessor) : ICurrentUserService
{
    public string? UserId =>
        httpContextAccessor.HttpContext?.User.FindFirstValue(JwtRegisteredClaimNames.Sub)
        ?? httpContextAccessor.HttpContext?.User.FindFirstValue(ClaimTypes.NameIdentifier);

    public string? UserName =>
        httpContextAccessor.HttpContext?.User.FindFirstValue(JwtRegisteredClaimNames.UniqueName)
        ?? httpContextAccessor.HttpContext?.User.FindFirstValue(ClaimTypes.Name);

    public IReadOnlyList<string> Roles =>
        httpContextAccessor.HttpContext?.User.FindAll(ClaimTypes.Role)
            .Select(c => c.Value).ToList().AsReadOnly()
        ?? (IReadOnlyList<string>)Array.Empty<string>();

    public IReadOnlyList<string> Permissions =>
        httpContextAccessor.HttpContext?.User.FindAll("permission")
            .Select(c => c.Value).ToList().AsReadOnly()
        ?? (IReadOnlyList<string>)Array.Empty<string>();
}
