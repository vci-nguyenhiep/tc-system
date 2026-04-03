import { useEffect, useState, type FC } from 'react';
import { Table, Button, Input, Tag, Space, Popconfirm, Card } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { TableProps } from 'antd';
import { usePermission } from '../../../shared/hooks/usePermission';
import { PERMISSIONS } from '../../../shared/constants/permissions';
import type { Branch, CreateBranchRequest } from '../types';
import { useBranches } from '../hooks/useBranches';
import BranchForm from './BranchForm';

const BranchList: FC = () => {
  const { hasPermission } = usePermission();
  const { branches, loading, pagination, fetchBranches, createBranch, updateBranch, deleteBranch } =
    useBranches();

  const [searchTerm, setSearchTerm] = useState('');
  const [formVisible, setFormVisible] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [editingBranch, setEditingBranch] = useState<Branch | null>(null);

  useEffect(() => {
    fetchBranches({ pageNumber: 1, pageSize: 10 });
  }, [fetchBranches]);

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    fetchBranches({ searchTerm: value, pageNumber: 1, pageSize: pagination.pageSize });
  };

  const handleTableChange = (page: number, pageSize: number) => {
    fetchBranches({ searchTerm, pageNumber: page, pageSize });
  };

  const handleCreate = () => {
    setEditingBranch(null);
    setFormVisible(true);
  };

  const handleEdit = (branch: Branch) => {
    setEditingBranch(branch);
    setFormVisible(true);
  };

  const handleDelete = async (id: string) => {
    const success = await deleteBranch(id);
    if (success) {
      fetchBranches({ searchTerm, pageNumber: pagination.current, pageSize: pagination.pageSize });
    }
  };

  const handleFormSubmit = async (values: CreateBranchRequest) => {
    setFormLoading(true);
    try {
      let success: boolean;
      if (editingBranch) {
        success = await updateBranch(editingBranch.id, {
          ...values,
          id: editingBranch.id,
          isActive: editingBranch.isActive,
        });
      } else {
        success = await createBranch(values);
      }
      if (success) {
        setFormVisible(false);
        setEditingBranch(null);
        fetchBranches({ searchTerm, pageNumber: pagination.current, pageSize: pagination.pageSize });
      }
    } finally {
      setFormLoading(false);
    }
  };

  const handleFormCancel = () => {
    setFormVisible(false);
    setEditingBranch(null);
  };

  const columns: TableProps<Branch>['columns'] = [
    { title: 'Mã', dataIndex: 'code', key: 'code', width: 120 },
    { title: 'Tên chi nhánh', dataIndex: 'name', key: 'name' },
    { title: 'Địa chỉ', dataIndex: 'address', key: 'address', responsive: ['md'] },
    { title: 'Số điện thoại', dataIndex: 'phoneNumber', key: 'phoneNumber', responsive: ['lg'] },
    { title: 'Email', dataIndex: 'email', key: 'email', responsive: ['lg'] },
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
          {hasPermission(PERMISSIONS.BRANCHES.EDIT) && (
            <Button type="link" icon={<EditOutlined />} onClick={() => handleEdit(record)} />
          )}
          {hasPermission(PERMISSIONS.BRANCHES.DELETE) && (
            <Popconfirm
              title="Xác nhận xóa"
              description="Bạn có chắc chắn muốn xóa chi nhánh này?"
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
      title="Quản lý chi nhánh"
      extra={
        <Space wrap>
          <Input.Search
            placeholder="Tìm kiếm chi nhánh..."
            allowClear
            onSearch={handleSearch}
            style={{ width: 250 }}
          />
          {hasPermission(PERMISSIONS.BRANCHES.CREATE) && (
            <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
              Thêm chi nhánh
            </Button>
          )}
        </Space>
      }
    >
      <Table
        columns={columns}
        dataSource={branches}
        rowKey="id"
        loading={loading}
        pagination={{
          current: pagination.current,
          pageSize: pagination.pageSize,
          total: pagination.total,
          showSizeChanger: true,
          showTotal: (total) => `Tổng ${total} chi nhánh`,
          onChange: handleTableChange,
        }}
      />

      <BranchForm
        open={formVisible}
        branch={editingBranch}
        onSubmit={handleFormSubmit}
        onCancel={handleFormCancel}
        loading={formLoading}
      />
    </Card>
  );
};

export default BranchList;
