namespace HRM.Domain.Common;

public abstract class BaseAuditableEntity : BaseEntity
{
    public string CreatedBy { get; set; } = string.Empty;

    public DateTimeOffset CreatedAt { get; set; }

    public string? LastModifiedBy { get; set; }

    public DateTimeOffset? LastModifiedAt { get; set; }

    public bool IsDeleted { get; set; }
}
