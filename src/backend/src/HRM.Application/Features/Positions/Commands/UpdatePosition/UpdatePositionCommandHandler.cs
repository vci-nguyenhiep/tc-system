using HRM.Application.Common.Interfaces;
using HRM.Application.Common.Models;
using HRM.Domain.Exceptions;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace HRM.Application.Features.Positions.Commands.UpdatePosition;

public sealed class UpdatePositionCommandHandler(
    IApplicationDbContext context) : IRequestHandler<UpdatePositionCommand, Result>
{
    public async Task<Result> Handle(UpdatePositionCommand request, CancellationToken cancellationToken)
    {
        var position = await context.Positions
            .FirstOrDefaultAsync(p => p.Id == request.Id, cancellationToken)
            ?? throw new NotFoundException(nameof(Domain.Entities.Position), request.Id);

        position.Name = request.Name;
        position.Code = request.Code;
        position.Description = request.Description;
        position.DepartmentId = request.DepartmentId;
        position.Level = request.Level;
        position.IsActive = request.IsActive;

        await context.SaveChangesAsync(cancellationToken);

        return Result.Success("Position updated successfully.");
    }
}
