namespace HRM.Application.Features.Branches;

public sealed record BranchDto(
    Guid Id,
    string Name,
    string Code,
    string? Address,
    string? PhoneNumber,
    string? Email,
    bool IsActive,
    DateTimeOffset CreatedAt);
