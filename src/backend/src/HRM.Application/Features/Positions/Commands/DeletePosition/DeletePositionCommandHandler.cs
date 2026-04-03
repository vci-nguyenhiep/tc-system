using HRM.Application.Common.Interfaces;
using HRM.Application.Common.Models;
using HRM.Domain.Exceptions;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace HRM.Application.Features.Positions.Commands.DeletePosition;

public sealed class DeletePositionCommandHandler(
    IApplicationDbContext context) : IRequestHandler<DeletePositionCommand, Result>
{
    public async Task<Result> Handle(DeletePositionCommand request, CancellationToken cancellationToken)
    {
        var position = await context.Positions
            .FirstOrDefaultAsync(p => p.Id == request.Id, cancellationToken)
            ?? throw new NotFoundException(nameof(Domain.Entities.Position), request.Id);

        position.IsDeleted = true;

        await context.SaveChangesAsync(cancellationToken);

        return Result.Success("Position deleted successfully.");
    }
}
