using HRM.Application.Common.Interfaces;
using HRM.Application.Common.Models;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace HRM.Application.Features.Positions.Queries.GetPositions;

public sealed class GetPositionsQueryHandler(
    IApplicationDbContext context) : IRequestHandler<GetPositionsQuery, PaginatedList<PositionDto>>
{
    public async Task<PaginatedList<PositionDto>> Handle(GetPositionsQuery request, CancellationToken cancellationToken)
    {
        var query = context.Positions
            .AsNoTracking()
            .Include(p => p.Department)
            .AsQueryable();

        if (!string.IsNullOrWhiteSpace(request.SearchTerm))
        {
            var term = request.SearchTerm.ToLower();
            query = query.Where(p =>
                p.Name.ToLower().Contains(term) ||
                p.Code.ToLower().Contains(term));
        }

        if (request.DepartmentId.HasValue)
            query = query.Where(p => p.DepartmentId == request.DepartmentId.Value);

        query = query.OrderByDescending(p => p.CreatedAt);

        var totalCount = await query.CountAsync(cancellationToken);

        var items = await query
            .Skip((request.PageNumber - 1) * request.PageSize)
            .Take(request.PageSize)
            .Select(p => new PositionDto(
                p.Id, p.Name, p.Code, p.Description,
                p.DepartmentId, p.Department.Name,
                p.Level, p.IsActive, p.CreatedAt))
            .ToListAsync(cancellationToken);

        return new PaginatedList<PositionDto>(items, totalCount, request.PageNumber, request.PageSize);
    }
}
