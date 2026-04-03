using HRM.Domain.Entities;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;

namespace HRM.Infrastructure.Persistence.Seeds;

public static class DataSeeder
{
    public static async Task SeedAsync(IServiceProvider serviceProvider)
    {
        using var scope = serviceProvider.CreateScope();
        var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
        var logger = scope.ServiceProvider.GetRequiredService<ILogger<ApplicationDbContext>>();

        try
        {
            await context.Database.MigrateAsync();

            if (!await context.Roles.AnyAsync())
            {
                await SeedRolesAndPermissionsAsync(context);
                await SeedAdminUserAsync(context);
                logger.LogInformation("Seed data applied successfully");
            }
        }
        catch (Exception ex)
        {
            logger.LogError(ex, "An error occurred while seeding the database");
        }
    }

    private static async Task SeedRolesAndPermissionsAsync(ApplicationDbContext context)
    {
        var adminRole = new Role { Name = "Admin", Description = "System Administrator" };
        var hrRole = new Role { Name = "HR", Description = "Human Resources" };
        var managerRole = new Role { Name = "Manager", Description = "Department Manager" };
        var employeeRole = new Role { Name = "Employee", Description = "Regular Employee" };

        context.Roles.AddRange(adminRole, hrRole, managerRole, employeeRole);
        await context.SaveChangesAsync();

        var modules = new[] { "Branches", "Departments", "Positions" };
        var actions = new[] { "view", "create", "edit", "delete" };

        var permissions = new List<Permission>();
        foreach (var module in modules)
        {
            foreach (var action in actions)
            {
                permissions.Add(new Permission
                {
                    Code = $"{module.ToLowerInvariant()}.{action}",
                    Name = $"{action[..1].ToUpperInvariant()}{action[1..]} {module}",
                    Module = module
                });
            }
        }

        context.Permissions.AddRange(permissions);
        await context.SaveChangesAsync();

        var viewPermissions = permissions.Where(p => p.Code.EndsWith(".view")).ToList();
        var rolePermissions = new List<RolePermission>();

        foreach (var perm in permissions)
        {
            rolePermissions.Add(new RolePermission { RoleId = adminRole.Id, PermissionId = perm.Id });
            rolePermissions.Add(new RolePermission { RoleId = hrRole.Id, PermissionId = perm.Id });
        }

        foreach (var perm in viewPermissions)
        {
            rolePermissions.Add(new RolePermission { RoleId = managerRole.Id, PermissionId = perm.Id });
            rolePermissions.Add(new RolePermission { RoleId = employeeRole.Id, PermissionId = perm.Id });
        }

        context.RolePermissions.AddRange(rolePermissions);
        await context.SaveChangesAsync();

        // Store admin role id for user seeding
        context.Entry(adminRole).State = EntityState.Detached;
        _adminRoleId = adminRole.Id;
    }

    private static Guid _adminRoleId;

    private static async Task SeedAdminUserAsync(ApplicationDbContext context)
    {
        var adminUser = new User
        {
            UserName = "admin",
            Email = "admin@hrm.com",
            PasswordHash = BCrypt.Net.BCrypt.HashPassword("Admin@123"),
            FullName = "System Administrator",
            IsActive = true
        };

        context.Users.Add(adminUser);
        await context.SaveChangesAsync();

        context.UserRoles.Add(new UserRole
        {
            UserId = adminUser.Id,
            RoleId = _adminRoleId
        });

        await context.SaveChangesAsync();
    }
}
