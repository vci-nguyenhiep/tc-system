using HRM.Application.Common.Models;
using MediatR;

namespace HRM.Application.Features.Branches.Commands.UpdateBranch;

public sealed record UpdateBranchCommand(
    Guid Id,
    string Name,
    string Code,
    string? Address,
    string? PhoneNumber,
    string? Email,
    bool IsActive) : IRequest<Result>;
