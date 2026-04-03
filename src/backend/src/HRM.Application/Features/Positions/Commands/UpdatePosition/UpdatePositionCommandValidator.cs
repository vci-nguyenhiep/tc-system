using FluentValidation;
using HRM.Application.Common.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace HRM.Application.Features.Positions.Commands.UpdatePosition;

public sealed class UpdatePositionCommandValidator : AbstractValidator<UpdatePositionCommand>
{
    public UpdatePositionCommandValidator(IApplicationDbContext context)
    {
        RuleFor(x => x.Id).NotEmpty();

        RuleFor(x => x.Name)
            .NotEmpty().WithMessage("Name is required.")
            .MaximumLength(200).WithMessage("Name must not exceed 200 characters.");

        RuleFor(x => x.Code)
            .NotEmpty().WithMessage("Code is required.")
            .MaximumLength(50).WithMessage("Code must not exceed 50 characters.")
            .MustAsync(async (cmd, code, ct) =>
                !await context.Positions.AnyAsync(p => p.Code == code && p.Id != cmd.Id, ct))
            .WithMessage("A position with this code already exists.");

        RuleFor(x => x.DepartmentId)
            .NotEmpty().WithMessage("DepartmentId is required.")
            .MustAsync(async (id, ct) => await context.Departments.AnyAsync(d => d.Id == id, ct))
            .WithMessage("Department not found.");

        RuleFor(x => x.Level)
            .GreaterThanOrEqualTo(0).WithMessage("Level must be non-negative.");
    }
}
