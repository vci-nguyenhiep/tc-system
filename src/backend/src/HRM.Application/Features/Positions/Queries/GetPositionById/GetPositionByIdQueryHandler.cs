using HRM.Application.Common.Interfaces;
using HRM.Domain.Exceptions;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace HRM.Application.Features.Positions.Queries.GetPositionById;

public sealed class GetPositionByIdQueryHandler(
    IApplicationDbContext context) : IRequestHandler<GetPositionByIdQuery, PositionDto>
{
    public async Task<PositionDto> Handle(GetPositionByIdQuery request, CancellationToken cancellationToken)
    {
        var position = await context.Positions
            .AsNoTracking()
            .Include(p => p.Department)
            .FirstOrDefaultAsync(p => p.Id == request.Id, cancellationToken)
            ?? throw new NotFoundException(nameof(Domain.Entities.Position), request.Id);

        return new PositionDto(
            position.Id, position.Name, position.Code, position.Description,
            position.DepartmentId, position.Department.Name,
            position.Level, position.IsActive, position.CreatedAt);
    }
}
