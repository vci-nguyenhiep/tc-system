using HRM.Application.Common.Models;
using MediatR;

namespace HRM.Application.Features.Departments.Queries.GetDepartments;

public sealed record GetDepartmentsQuery(
    string? SearchTerm,
    Guid? BranchId,
    int PageNumber = 1,
    int PageSize = 10) : IRequest<PaginatedList<DepartmentDto>>;
