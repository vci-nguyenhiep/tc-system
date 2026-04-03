using FluentValidation;
using HRM.Application.Common.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace HRM.Application.Features.Departments.Commands.UpdateDepartment;

public sealed class UpdateDepartmentCommandValidator : AbstractValidator<UpdateDepartmentCommand>
{
    public UpdateDepartmentCommandValidator(IApplicationDbContext context)
    {
        RuleFor(x => x.Id).NotEmpty();

        RuleFor(x => x.Name)
            .NotEmpty().WithMessage("Name is required.")
            .MaximumLength(200).WithMessage("Name must not exceed 200 characters.");

        RuleFor(x => x.Code)
            .NotEmpty().WithMessage("Code is required.")
            .MaximumLength(50).WithMessage("Code must not exceed 50 characters.")
            .MustAsync(async (cmd, code, ct) =>
                !await context.Departments.AnyAsync(d => d.Code == code && d.Id != cmd.Id, ct))
            .WithMessage("A department with this code already exists.");

        RuleFor(x => x.BranchId)
            .NotEmpty().WithMessage("BranchId is required.")
            .MustAsync(async (id, ct) => await context.Branches.AnyAsync(b => b.Id == id, ct))
            .WithMessage("Branch not found.");
    }
}
