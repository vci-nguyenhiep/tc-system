namespace HRM.Application.Features.Departments;

public sealed record DepartmentDto(
    Guid Id,
    string Name,
    string Code,
    string? Description,
    Guid BranchId,
    string BranchName,
    Guid? ManagerId,
    string? ManagerName,
    bool IsActive,
    DateTimeOffset CreatedAt);
