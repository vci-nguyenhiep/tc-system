using HRM.Application.Common.Models;
using MediatR;

namespace HRM.Application.Features.Departments.Commands.UpdateDepartment;

public sealed record UpdateDepartmentCommand(
    Guid Id,
    string Name,
    string Code,
    string? Description,
    Guid BranchId,
    Guid? ManagerId,
    bool IsActive) : IRequest<Result>;
