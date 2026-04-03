using MediatR;

namespace HRM.Application.Features.Auth.Commands.Login;

public sealed record LoginCommand(string UserName, string Password) : IRequest<LoginResponse>;
