using HRM.Application.Common.Interfaces;
using HRM.Domain.Exceptions;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace HRM.Application.Features.Departments.Queries.GetDepartmentById;

public sealed class GetDepartmentByIdQueryHandler(
    IApplicationDbContext context) : IRequestHandler<GetDepartmentByIdQuery, DepartmentDto>
{
    public async Task<DepartmentDto> Handle(GetDepartmentByIdQuery request, CancellationToken cancellationToken)
    {
        var department = await context.Departments
            .AsNoTracking()
            .Include(d => d.Branch)
            .Include(d => d.Manager)
            .FirstOrDefaultAsync(d => d.Id == request.Id, cancellationToken)
            ?? throw new NotFoundException(nameof(Domain.Entities.Department), request.Id);

        return new DepartmentDto(
            department.Id, department.Name, department.Code, department.Description,
            department.BranchId, department.Branch.Name,
            department.ManagerId, department.Manager?.FullName,
            department.IsActive, department.CreatedAt);
    }
}
