using HRM.Application.Features.Auth.Commands.Login;
using MediatR;

namespace HRM.Application.Features.Auth.Commands.RefreshToken;

public sealed record RefreshTokenCommand(string AccessToken, string RefreshToken) : IRequest<LoginResponse>;
