using MediatR;

namespace HRM.Application.Features.Branches.Queries.GetBranchById;

public sealed record GetBranchByIdQuery(Guid Id) : IRequest<BranchDto>;
