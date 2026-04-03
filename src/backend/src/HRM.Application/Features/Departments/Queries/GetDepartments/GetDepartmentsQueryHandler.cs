using HRM.Application.Common.Interfaces;
using HRM.Application.Common.Models;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace HRM.Application.Features.Departments.Queries.GetDepartments;

public sealed class GetDepartmentsQueryHandler(
    IApplicationDbContext context) : IRequestHandler<GetDepartmentsQuery, PaginatedList<DepartmentDto>>
{
    public async Task<PaginatedList<DepartmentDto>> Handle(GetDepartmentsQuery request, CancellationToken cancellationToken)
    {
        var query = context.Departments
            .AsNoTracking()
            .Include(d => d.Branch)
            .Include(d => d.Manager)
            .AsQueryable();

        if (!string.IsNullOrWhiteSpace(request.SearchTerm))
        {
            var term = request.SearchTerm.ToLower();
            query = query.Where(d =>
                d.Name.ToLower().Contains(term) ||
                d.Code.ToLower().Contains(term));
        }

        if (request.BranchId.HasValue)
            query = query.Where(d => d.BranchId == request.BranchId.Value);

        query = query.OrderByDescending(d => d.CreatedAt);

        var totalCount = await query.CountAsync(cancellationToken);

        var items = await query
            .Skip((request.PageNumber - 1) * request.PageSize)
            .Take(request.PageSize)
            .Select(d => new DepartmentDto(
                d.Id, d.Name, d.Code, d.Description,
                d.BranchId, d.Branch.Name,
                d.ManagerId, d.Manager != null ? d.Manager.FullName : null,
                d.IsActive, d.CreatedAt))
            .ToListAsync(cancellationToken);

        return new PaginatedList<DepartmentDto>(items, totalCount, request.PageNumber, request.PageSize);
    }
}
