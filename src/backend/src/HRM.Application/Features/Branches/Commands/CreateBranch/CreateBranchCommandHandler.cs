using HRM.Application.Common.Interfaces;
using HRM.Application.Common.Models;
using HRM.Domain.Entities;
using MediatR;

namespace HRM.Application.Features.Branches.Commands.CreateBranch;

public sealed class CreateBranchCommandHandler(
    IApplicationDbContext context) : IRequestHandler<CreateBranchCommand, Result<Guid>>
{
    public async Task<Result<Guid>> Handle(CreateBranchCommand request, CancellationToken cancellationToken)
    {
        var branch = new Branch
        {
            Name = request.Name,
            Code = request.Code,
            Address = request.Address,
            PhoneNumber = request.PhoneNumber,
            Email = request.Email
        };

        context.Branches.Add(branch);
        await context.SaveChangesAsync(cancellationToken);

        return Result<Guid>.Success(branch.Id);
    }
}
