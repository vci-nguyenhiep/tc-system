using HRM.Application.Common.Interfaces;
using HRM.Application.Common.Models;
using HRM.Domain.Exceptions;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace HRM.Application.Features.Departments.Commands.DeleteDepartment;

public sealed class DeleteDepartmentCommandHandler(
    IApplicationDbContext context) : IRequestHandler<DeleteDepartmentCommand, Result>
{
    public async Task<Result> Handle(DeleteDepartmentCommand request, CancellationToken cancellationToken)
    {
        var department = await context.Departments
            .FirstOrDefaultAsync(d => d.Id == request.Id, cancellationToken)
            ?? throw new NotFoundException(nameof(Domain.Entities.Department), request.Id);

        department.IsDeleted = true;

        await context.SaveChangesAsync(cancellationToken);

        return Result.Success("Department deleted successfully.");
    }
}
