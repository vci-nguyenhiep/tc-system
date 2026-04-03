export const PERMISSIONS = {
  DASHBOARD_VIEW: 'dashboard.view',

  BRANCHES: {
    VIEW: 'branches.view',
    CREATE: 'branches.create',
    EDIT: 'branches.edit',
    DELETE: 'branches.delete',
  },

  DEPARTMENTS: {
    VIEW: 'departments.view',
    CREATE: 'departments.create',
    EDIT: 'departments.edit',
    DELETE: 'departments.delete',
  },

  POSITIONS: {
    VIEW: 'positions.view',
    CREATE: 'positions.create',
    EDIT: 'positions.edit',
    DELETE: 'positions.delete',
  },

  EMPLOYEE_VIEW: 'employee.view',
  EMPLOYEE_CREATE: 'employee.create',
  EMPLOYEE_EDIT: 'employee.edit',
  EMPLOYEE_DELETE: 'employee.delete',

  ATTENDANCE_VIEW: 'attendance.view',
  ATTENDANCE_MANAGE: 'attendance.manage',

  LEAVE_VIEW: 'leave.view',
  LEAVE_REQUEST: 'leave.request',
  LEAVE_APPROVE: 'leave.approve',

  PAYROLL_VIEW: 'payroll.view',
  PAYROLL_MANAGE: 'payroll.manage',

  KPI_VIEW: 'kpi.view',
  KPI_MANAGE: 'kpi.manage',

  TRAINING_VIEW: 'training.view',
  TRAINING_MANAGE: 'training.manage',

  ASSET_VIEW: 'asset.view',
  ASSET_MANAGE: 'asset.manage',
} as const;
