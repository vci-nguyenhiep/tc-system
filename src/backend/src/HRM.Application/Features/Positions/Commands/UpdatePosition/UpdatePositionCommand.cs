using HRM.Application.Common.Models;
using MediatR;

namespace HRM.Application.Features.Positions.Commands.UpdatePosition;

public sealed record UpdatePositionCommand(
    Guid Id,
    string Name,
    string Code,
    string? Description,
    Guid DepartmentId,
    int Level,
    bool IsActive) : IRequest<Result>;
