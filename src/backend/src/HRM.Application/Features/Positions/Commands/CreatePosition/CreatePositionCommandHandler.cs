using HRM.Application.Common.Interfaces;
using HRM.Application.Common.Models;
using HRM.Domain.Entities;
using MediatR;

namespace HRM.Application.Features.Positions.Commands.CreatePosition;

public sealed class CreatePositionCommandHandler(
    IApplicationDbContext context) : IRequestHandler<CreatePositionCommand, Result<Guid>>
{
    public async Task<Result<Guid>> Handle(CreatePositionCommand request, CancellationToken cancellationToken)
    {
        var position = new Position
        {
            Name = request.Name,
            Code = request.Code,
            Description = request.Description,
            DepartmentId = request.DepartmentId,
            Level = request.Level
        };

        context.Positions.Add(position);
        await context.SaveChangesAsync(cancellationToken);

        return Result<Guid>.Success(position.Id);
    }
}
