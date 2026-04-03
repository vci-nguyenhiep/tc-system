using HRM.Domain.Common;

namespace HRM.Domain.Entities;

public sealed class Department : BaseAuditableEntity
{
    public string Name { get; set; } = string.Empty;

    public string Code { get; set; } = string.Empty;

    public string? Description { get; set; }

    public Guid BranchId { get; set; }

    public Guid? ManagerId { get; set; }

    public bool IsActive { get; set; } = true;

    public Branch Branch { get; set; } = null!;

    public User? Manager { get; set; }

    public ICollection<Position> Positions { get; set; } = [];
}
