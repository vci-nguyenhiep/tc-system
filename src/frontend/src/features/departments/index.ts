export { default as DepartmentList } from './components/DepartmentList';
export { default as DepartmentForm } from './components/DepartmentForm';
export { useDepartments } from './hooks/useDepartments';
export { default as departmentService } from './services/departmentService';
export type {
  Department,
  CreateDepartmentRequest,
  UpdateDepartmentRequest,
  GetDepartmentsParams,
} from './types';
