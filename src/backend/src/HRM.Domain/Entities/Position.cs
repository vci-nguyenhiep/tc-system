using HRM.Domain.Common;

namespace HRM.Domain.Entities;

public sealed class Position : BaseAuditableEntity
{
    public string Name { get; set; } = string.Empty;

    public string Code { get; set; } = string.Empty;

    public string? Description { get; set; }

    public Guid DepartmentId { get; set; }

    public int Level { get; set; }

    public bool IsActive { get; set; } = true;

    public Department Department { get; set; } = null!;
}
