using HRM.Application.Common.Models;
using MediatR;

namespace HRM.Application.Features.Positions.Commands.CreatePosition;

public sealed record CreatePositionCommand(
    string Name,
    string Code,
    string? Description,
    Guid DepartmentId,
    int Level = 0) : IRequest<Result<Guid>>;
