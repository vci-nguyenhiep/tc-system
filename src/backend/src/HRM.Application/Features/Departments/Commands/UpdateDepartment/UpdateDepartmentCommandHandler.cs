using HRM.Application.Common.Interfaces;
using HRM.Application.Common.Models;
using HRM.Domain.Exceptions;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace HRM.Application.Features.Departments.Commands.UpdateDepartment;

public sealed class UpdateDepartmentCommandHandler(
    IApplicationDbContext context) : IRequestHandler<UpdateDepartmentCommand, Result>
{
    public async Task<Result> Handle(UpdateDepartmentCommand request, CancellationToken cancellationToken)
    {
        var department = await context.Departments
            .FirstOrDefaultAsync(d => d.Id == request.Id, cancellationToken)
            ?? throw new NotFoundException(nameof(Domain.Entities.Department), request.Id);

        department.Name = request.Name;
        department.Code = request.Code;
        department.Description = request.Description;
        department.BranchId = request.BranchId;
        department.ManagerId = request.ManagerId;
        department.IsActive = request.IsActive;

        await context.SaveChangesAsync(cancellationToken);

        return Result.Success("Department updated successfully.");
    }
}
