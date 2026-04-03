namespace HRM.Application.Features.Positions;

public sealed record PositionDto(
    Guid Id,
    string Name,
    string Code,
    string? Description,
    Guid DepartmentId,
    string DepartmentName,
    int Level,
    bool IsActive,
    DateTimeOffset CreatedAt);
