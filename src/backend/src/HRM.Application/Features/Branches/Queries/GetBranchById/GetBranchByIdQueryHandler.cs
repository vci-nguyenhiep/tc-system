using HRM.Application.Common.Interfaces;
using HRM.Domain.Exceptions;
using Mapster;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace HRM.Application.Features.Branches.Queries.GetBranchById;

public sealed class GetBranchByIdQueryHandler(
    IApplicationDbContext context) : IRequestHandler<GetBranchByIdQuery, BranchDto>
{
    public async Task<BranchDto> Handle(GetBranchByIdQuery request, CancellationToken cancellationToken)
    {
        var branch = await context.Branches
            .AsNoTracking()
            .FirstOrDefaultAsync(b => b.Id == request.Id, cancellationToken)
            ?? throw new NotFoundException(nameof(Domain.Entities.Branch), request.Id);

        return branch.Adapt<BranchDto>();
    }
}
