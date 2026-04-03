using HRM.Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace HRM.Application.Common.Interfaces;

public interface IApplicationDbContext
{
    DbSet<User> Users { get; }
    DbSet<Role> Roles { get; }
    DbSet<Permission> Permissions { get; }
    DbSet<UserRole> UserRoles { get; }
    DbSet<RolePermission> RolePermissions { get; }
    DbSet<Branch> Branches { get; }
    DbSet<Department> Departments { get; }
    DbSet<Position> Positions { get; }

    Task<int> SaveChangesAsync(CancellationToken cancellationToken = default);
}
