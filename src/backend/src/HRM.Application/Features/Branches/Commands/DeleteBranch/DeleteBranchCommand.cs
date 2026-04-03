using HRM.Application.Common.Models;
using MediatR;

namespace HRM.Application.Features.Branches.Commands.DeleteBranch;

public sealed record DeleteBranchCommand(Guid Id) : IRequest<Result>;
