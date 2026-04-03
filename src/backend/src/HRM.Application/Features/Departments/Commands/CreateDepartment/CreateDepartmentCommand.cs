using HRM.Application.Common.Models;
using MediatR;

namespace HRM.Application.Features.Departments.Commands.CreateDepartment;

public sealed record CreateDepartmentCommand(
    string Name,
    string Code,
    string? Description,
    Guid BranchId,
    Guid? ManagerId) : IRequest<Result<Guid>>;
