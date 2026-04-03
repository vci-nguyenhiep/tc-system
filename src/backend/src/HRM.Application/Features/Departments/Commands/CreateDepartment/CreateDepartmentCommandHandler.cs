using HRM.Application.Common.Interfaces;
using HRM.Application.Common.Models;
using HRM.Domain.Entities;
using MediatR;

namespace HRM.Application.Features.Departments.Commands.CreateDepartment;

public sealed class CreateDepartmentCommandHandler(
    IApplicationDbContext context) : IRequestHandler<CreateDepartmentCommand, Result<Guid>>
{
    public async Task<Result<Guid>> Handle(CreateDepartmentCommand request, CancellationToken cancellationToken)
    {
        var department = new Department
        {
            Name = request.Name,
            Code = request.Code,
            Description = request.Description,
            BranchId = request.BranchId,
            ManagerId = request.ManagerId
        };

        context.Departments.Add(department);
        await context.SaveChangesAsync(cancellationToken);

        return Result<Guid>.Success(department.Id);
    }
}
