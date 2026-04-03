using HRM.Application.Common.Models;
using MediatR;

namespace HRM.Application.Features.Branches.Commands.CreateBranch;

public sealed record CreateBranchCommand(
    string Name,
    string Code,
    string? Address,
    string? PhoneNumber,
    string? Email) : IRequest<Result<Guid>>;
