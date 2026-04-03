using MediatR;

namespace HRM.Application.Features.Positions.Queries.GetPositionById;

public sealed record GetPositionByIdQuery(Guid Id) : IRequest<PositionDto>;
