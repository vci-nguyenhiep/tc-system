using HRM.Application.Common.Models;
using MediatR;

namespace HRM.Application.Features.Positions.Queries.GetPositions;

public sealed record GetPositionsQuery(
    string? SearchTerm,
    Guid? DepartmentId,
    int PageNumber = 1,
    int PageSize = 10) : IRequest<PaginatedList<PositionDto>>;
