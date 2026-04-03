using HRM.Application.Common.Models;
using MediatR;

namespace HRM.Application.Features.Branches.Queries.GetBranches;

public sealed record GetBranchesQuery(
    string? SearchTerm,
    int PageNumber = 1,
    int PageSize = 10) : IRequest<PaginatedList<BranchDto>>;
