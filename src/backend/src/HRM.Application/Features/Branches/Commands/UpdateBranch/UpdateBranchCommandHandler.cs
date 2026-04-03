using HRM.Application.Common.Interfaces;
using HRM.Application.Common.Models;
using HRM.Domain.Exceptions;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace HRM.Application.Features.Branches.Commands.UpdateBranch;

public sealed class UpdateBranchCommandHandler(
    IApplicationDbContext context) : IRequestHandler<UpdateBranchCommand, Result>
{
    public async Task<Result> Handle(UpdateBranchCommand request, CancellationToken cancellationToken)
    {
        var branch = await context.Branches
            .FirstOrDefaultAsync(b => b.Id == request.Id, cancellationToken)
            ?? throw new NotFoundException(nameof(Domain.Entities.Branch), request.Id);

        branch.Name = request.Name;
        branch.Code = request.Code;
        branch.Address = request.Address;
        branch.PhoneNumber = request.PhoneNumber;
        branch.Email = request.Email;
        branch.IsActive = request.IsActive;

        await context.SaveChangesAsync(cancellationToken);

        return Result.Success("Branch updated successfully.");
    }
}
