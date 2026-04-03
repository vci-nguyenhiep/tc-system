using HRM.Application.Common.Interfaces;
using HRM.Application.Common.Models;
using Mapster;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace HRM.Application.Features.Branches.Queries.GetBranches;

public sealed class GetBranchesQueryHandler(
    IApplicationDbContext context) : IRequestHandler<GetBranchesQuery, PaginatedList<BranchDto>>
{
    public async Task<PaginatedList<BranchDto>> Handle(GetBranchesQuery request, CancellationToken cancellationToken)
    {
        var query = context.Branches.AsNoTracking().AsQueryable();

        if (!string.IsNullOrWhiteSpace(request.SearchTerm))
        {
            var term = request.SearchTerm.ToLower();
            query = query.Where(b =>
                b.Name.ToLower().Contains(term) ||
                b.Code.ToLower().Contains(term));
        }

        query = query.OrderByDescending(b => b.CreatedAt);

        var totalCount = await query.CountAsync(cancellationToken);

        var items = await query
            .Skip((request.PageNumber - 1) * request.PageSize)
            .Take(request.PageSize)
            .ProjectToType<BranchDto>()
            .ToListAsync(cancellationToken);

        return new PaginatedList<BranchDto>(items, totalCount, request.PageNumber, request.PageSize);
    }
}
