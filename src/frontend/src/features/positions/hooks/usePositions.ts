import { useState, useCallback } from 'react';
import { notification } from 'antd';
import positionService from '../services/positionService';
import type {
  Position,
  CreatePositionRequest,
  UpdatePositionRequest,
  GetPositionsParams,
} from '../types';

interface PaginationState {
  current: number;
  pageSize: number;
  total: number;
}

export const usePositions = () => {
  const [positions, setPositions] = useState<Position[]>([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState<PaginationState>({
    current: 1,
    pageSize: 10,
    total: 0,
  });

  const fetchPositions = useCallback(async (params?: GetPositionsParams) => {
    setLoading(true);
    try {
      const { data } = await positionService.getAll(params);
      setPositions(data.data);
      setPagination({
        current: data.pagination.pageNumber,
        pageSize: data.pagination.pageSize,
        total: data.pagination.totalCount,
      });
    } catch {
      notification.error({
        message: 'Lỗi',
        description: 'Không thể tải danh sách chức vụ.',
      });
    } finally {
      setLoading(false);
    }
  }, []);

  const createPosition = useCallback(async (data: CreatePositionRequest): Promise<boolean> => {
    try {
      await positionService.create(data);
      notification.success({
        message: 'Thành công',
        description: 'Thêm chức vụ mới thành công.',
      });
      return true;
    } catch {
      notification.error({
        message: 'Lỗi',
        description: 'Không thể thêm chức vụ.',
      });
      return false;
    }
  }, []);

  const updatePosition = useCallback(
    async (id: string, data: UpdatePositionRequest): Promise<boolean> => {
      try {
        await positionService.update(id, data);
        notification.success({
          message: 'Thành công',
          description: 'Cập nhật chức vụ thành công.',
        });
        return true;
      } catch {
        notification.error({
          message: 'Lỗi',
          description: 'Không thể cập nhật chức vụ.',
        });
        return false;
      }
    },
    [],
  );

  const deletePosition = useCallback(async (id: string): Promise<boolean> => {
    try {
      await positionService.delete(id);
      notification.success({
        message: 'Thành công',
        description: 'Xóa chức vụ thành công.',
      });
      return true;
    } catch {
      notification.error({
        message: 'Lỗi',
        description: 'Không thể xóa chức vụ.',
      });
      return false;
    }
  }, []);

  return {
    positions,
    loading,
    pagination,
    fetchPositions,
    createPosition,
    updatePosition,
    deletePosition,
  };
};
