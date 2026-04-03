import { useState, useCallback } from 'react';
import { notification } from 'antd';
import departmentService from '../services/departmentService';
import type {
  Department,
  CreateDepartmentRequest,
  UpdateDepartmentRequest,
  GetDepartmentsParams,
} from '../types';

interface PaginationState {
  current: number;
  pageSize: number;
  total: number;
}

export const useDepartments = () => {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState<PaginationState>({
    current: 1,
    pageSize: 10,
    total: 0,
  });

  const fetchDepartments = useCallback(async (params?: GetDepartmentsParams) => {
    setLoading(true);
    try {
      const { data } = await departmentService.getAll(params);
      setDepartments(data.data);
      setPagination({
        current: data.pagination.pageNumber,
        pageSize: data.pagination.pageSize,
        total: data.pagination.totalCount,
      });
    } catch {
      notification.error({
        message: 'Lỗi',
        description: 'Không thể tải danh sách phòng ban.',
      });
    } finally {
      setLoading(false);
    }
  }, []);

  const createDepartment = useCallback(async (data: CreateDepartmentRequest): Promise<boolean> => {
    try {
      await departmentService.create(data);
      notification.success({
        message: 'Thành công',
        description: 'Thêm phòng ban mới thành công.',
      });
      return true;
    } catch {
      notification.error({
        message: 'Lỗi',
        description: 'Không thể thêm phòng ban.',
      });
      return false;
    }
  }, []);

  const updateDepartment = useCallback(
    async (id: string, data: UpdateDepartmentRequest): Promise<boolean> => {
      try {
        await departmentService.update(id, data);
        notification.success({
          message: 'Thành công',
          description: 'Cập nhật phòng ban thành công.',
        });
        return true;
      } catch {
        notification.error({
          message: 'Lỗi',
          description: 'Không thể cập nhật phòng ban.',
        });
        return false;
      }
    },
    [],
  );

  const deleteDepartment = useCallback(async (id: string): Promise<boolean> => {
    try {
      await departmentService.delete(id);
      notification.success({
        message: 'Thành công',
        description: 'Xóa phòng ban thành công.',
      });
      return true;
    } catch {
      notification.error({
        message: 'Lỗi',
        description: 'Không thể xóa phòng ban.',
      });
      return false;
    }
  }, []);

  return {
    departments,
    loading,
    pagination,
    fetchDepartments,
    createDepartment,
    updateDepartment,
    deleteDepartment,
  };
};
