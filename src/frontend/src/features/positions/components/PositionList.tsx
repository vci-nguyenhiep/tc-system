import { useEffect, useState, type FC } from 'react';
import { Table, Button, Input, Tag, Space, Popconfirm, Card, Select } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { TableProps } from 'antd';
import { usePermission } from '../../../shared/hooks/usePermission';
import { PERMISSIONS } from '../../../shared/constants/permissions';
import type { SelectOption } from '../../../shared/types/api';
import departmentService from '../../departments/services/departmentService';
import type { Position, CreatePositionRequest } from '../types';
import { usePositions } from '../hooks/usePositions';
import PositionForm from './PositionForm';

const PositionList: FC = () => {
  const { hasPermission } = usePermission();
  const {
    positions,
    loading,
    pagination,
    fetchPositions,
    createPosition,
    updatePosition,
    deletePosition,
  } = usePositions();

  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState<string | undefined>();
  const [departments, setDepartments] = useState<SelectOption[]>([]);
  const [formVisible, setFormVisible] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [editingPosition, setEditingPosition] = useState<Position | null>(null);

  useEffect(() => {
    fetchPositions({ pageNumber: 1, pageSize: 10 });
    departmentService
      .getAll({ pageSize: 1000 })
      .then(({ data }) => {
        setDepartments(data.data.map((d) => ({ label: d.name, value: d.id })));
      })
      .catch(() => {});
  }, [fetchPositions]);

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    fetchPositions({
      searchTerm: value,
      departmentId: departmentFilter,
      pageNumber: 1,
      pageSize: pagination.pageSize,
    });
  };

  const handleDepartmentFilter = (value: string | undefined) => {
    setDepartmentFilter(value);
    fetchPositions({
      searchTerm,
      departmentId: value,
      pageNumber: 1,
      pageSize: pagination.pageSize,
    });
  };

  const handleTableChange = (page: number, pageSize: number) => {
    fetchPositions({ searchTerm, departmentId: departmentFilter, pageNumber: page, pageSize });
  };

  const handleCreate = () => {
    setEditingPosition(null);
    setFormVisible(true);
  };

  const handleEdit = (position: Position) => {
    setEditingPosition(position);
    setFormVisible(true);
  };

  const handleDelete = async (id: string) => {
    const success = await deletePosition(id);
    if (success) {
      fetchPositions({
        searchTerm,
        departmentId: departmentFilter,
        pageNumber: pagination.current,
        pageSize: pagination.pageSize,
      });
    }
  };

  const handleFormSubmit = async (values: CreatePositionRequest) => {
    setFormLoading(true);
    try {
      let success: boolean;
      if (editingPosition) {
        success = await updatePosition(editingPosition.id, {
          ...values,
          id: editingPosition.id,
          isActive: editingPosition.isActive,
        });
      } else {
        success = await createPosition(values);
      }
      if (success) {
        setFormVisible(false);
        setEditingPosition(null);
        fetchPositions({
          searchTerm,
          departmentId: departmentFilter,
          pageNumber: pagination.current,
          pageSize: pagination.pageSize,
        });
      }
    } finally {
      setFormLoading(false);
    }
  };

  const handleFormCancel = () => {
    setFormVisible(false);
    setEditingPosition(null);
  };

  const columns: TableProps<Position>['columns'] = [
    { title: 'Mã', dataIndex: 'code', key: 'code', width: 120 },
    { title: 'Tên chức vụ', dataIndex: 'name', key: 'name' },
    { title: 'Phòng ban', dataIndex: 'departmentName', key: 'departmentName', responsive: ['md'] },
    {
      title: 'Cấp bậc',
      dataIndex: 'level',
      key: 'level',
      width: 100,
      responsive: ['md'],
      render: (level: number | null) => level ?? '—',
    },
    {
      title: 'Trạng thái',
      dataIndex: 'isActive',
      key: 'isActive',
      width: 140,
      render: (isActive: boolean) => (
        <Tag color={isActive ? 'green' : 'red'}>
          {isActive ? 'Hoạt động' : 'Ngừng hoạt động'}
        </Tag>
      ),
    },
    {
      title: 'Thao tác',
      key: 'actions',
      width: 120,
      render: (_, record) => (
        <Space>
          {hasPermission(PERMISSIONS.POSITIONS.EDIT) && (
            <Button type="link" icon={<EditOutlined />} onClick={() => handleEdit(record)} />
          )}
          {hasPermission(PERMISSIONS.POSITIONS.DELETE) && (
            <Popconfirm
              title="Xác nhận xóa"
              description="Bạn có chắc chắn muốn xóa chức vụ này?"
              onConfirm={() => handleDelete(record.id)}
              okText="Xóa"
              cancelText="Hủy"
            >
              <Button type="link" danger icon={<DeleteOutlined />} />
            </Popconfirm>
          )}
        </Space>
      ),
    },
  ];

  return (
    <Card
      title="Quản lý chức vụ"
      extra={
        <Space wrap>
          <Select
            placeholder="Lọc theo phòng ban"
            allowClear
            style={{ width: 200 }}
            options={departments}
            onChange={handleDepartmentFilter}
          />
          <Input.Search
            placeholder="Tìm kiếm chức vụ..."
            allowClear
            onSearch={handleSearch}
            style={{ width: 250 }}
          />
          {hasPermission(PERMISSIONS.POSITIONS.CREATE) && (
            <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
              Thêm chức vụ
            </Button>
          )}
        </Space>
      }
    >
      <Table
        columns={columns}
        dataSource={positions}
        rowKey="id"
        loading={loading}
        pagination={{
          current: pagination.current,
          pageSize: pagination.pageSize,
          total: pagination.total,
          showSizeChanger: true,
          showTotal: (total) => `Tổng ${total} chức vụ`,
          onChange: handleTableChange,
        }}
      />

      <PositionForm
        open={formVisible}
        position={editingPosition}
        departments={departments}
        onSubmit={handleFormSubmit}
        onCancel={handleFormCancel}
        loading={formLoading}
      />
    </Card>
  );
};

export default PositionList;
