using FluentValidation;
using HRM.Application.Common.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace HRM.Application.Features.Branches.Commands.UpdateBranch;

public sealed class UpdateBranchCommandValidator : AbstractValidator<UpdateBranchCommand>
{
    public UpdateBranchCommandValidator(IApplicationDbContext context)
    {
        RuleFor(x => x.Id).NotEmpty();

        RuleFor(x => x.Name)
            .NotEmpty().WithMessage("Name is required.")
            .MaximumLength(200).WithMessage("Name must not exceed 200 characters.");

        RuleFor(x => x.Code)
            .NotEmpty().WithMessage("Code is required.")
            .MaximumLength(50).WithMessage("Code must not exceed 50 characters.")
            .MustAsync(async (cmd, code, ct) =>
                !await context.Branches.AnyAsync(b => b.Code == code && b.Id != cmd.Id, ct))
            .WithMessage("A branch with this code already exists.");

        RuleFor(x => x.Email)
            .EmailAddress().When(x => !string.IsNullOrEmpty(x.Email))
            .WithMessage("A valid email is required.");
    }
}
