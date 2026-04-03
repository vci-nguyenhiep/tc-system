import { useState, useCallback } from 'react';
import { notification } from 'antd';
import branchService from '../services/branchService';
import type { Branch, CreateBranchRequest, UpdateBranchRequest, GetBranchesParams } from '../types';

interface PaginationState {
  current: number;
  pageSize: number;
  total: number;
}

export const useBranches = () => {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState<PaginationState>({
    current: 1,
    pageSize: 10,
    total: 0,
  });

  const fetchBranches = useCallback(async (params?: GetBranchesParams) => {
    setLoading(true);
    try {
      const { data } = await branchService.getAll(params);
      setBranches(data.data);
      setPagination({
        current: data.pagination.pageNumber,
        pageSize: data.pagination.pageSize,
        total: data.pagination.totalCount,
      });
    } catch {
      notification.error({
        message: 'Lỗi',
        description: 'Không thể tải danh sách chi nhánh.',
      });
    } finally {
      setLoading(false);
    }
  }, []);

  const createBranch = useCallback(async (data: CreateBranchRequest): Promise<boolean> => {
    try {
      await branchService.create(data);
      notification.success({
        message: 'Thành công',
        description: 'Thêm chi nhánh mới thành công.',
      });
      return true;
    } catch {
      notification.error({
        message: 'Lỗi',
        description: 'Không thể thêm chi nhánh.',
      });
      return false;
    }
  }, []);

  const updateBranch = useCallback(async (id: string, data: UpdateBranchRequest): Promise<boolean> => {
    try {
      await branchService.update(id, data);
      notification.success({
        message: 'Thành công',
        description: 'Cập nhật chi nhánh thành công.',
      });
      return true;
    } catch {
      notification.error({
        message: 'Lỗi',
        description: 'Không thể cập nhật chi nhánh.',
      });
      return false;
    }
  }, []);

  const deleteBranch = useCallback(async (id: string): Promise<boolean> => {
    try {
      await branchService.delete(id);
      notification.success({
        message: 'Thành công',
        description: 'Xóa chi nhánh thành công.',
      });
      return true;
    } catch {
      notification.error({
        message: 'Lỗi',
        description: 'Không thể xóa chi nhánh.',
      });
      return false;
    }
  }, []);

  return {
    branches,
    loading,
    pagination,
    fetchBranches,
    createBranch,
    updateBranch,
    deleteBranch,
  };
};
