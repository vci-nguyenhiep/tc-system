using HRM.Domain.Entities;

namespace HRM.Application.Common.Interfaces;

public interface ITokenService
{
    string GenerateAccessToken(User user, IList<string> roles, IList<string> permissions);
    string GenerateRefreshToken();
}
