using HRM.Application.Common.Models;
using MediatR;

namespace HRM.Application.Features.Positions.Commands.DeletePosition;

public sealed record DeletePositionCommand(Guid Id) : IRequest<Result>;
