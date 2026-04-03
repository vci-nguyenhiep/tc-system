using HRM.Application.Common.Interfaces;
using HRM.Application.Common.Models;
using HRM.Domain.Exceptions;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace HRM.Application.Features.Branches.Commands.DeleteBranch;

public sealed class DeleteBranchCommandHandler(
    IApplicationDbContext context) : IRequestHandler<DeleteBranchCommand, Result>
{
    public async Task<Result> Handle(DeleteBranchCommand request, CancellationToken cancellationToken)
    {
        var branch = await context.Branches
            .FirstOrDefaultAsync(b => b.Id == request.Id, cancellationToken)
            ?? throw new NotFoundException(nameof(Domain.Entities.Branch), request.Id);

        branch.IsDeleted = true;

        await context.SaveChangesAsync(cancellationToken);

        return Result.Success("Branch deleted successfully.");
    }
}
