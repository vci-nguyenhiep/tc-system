import { useEffect, useState, type FC } from 'react';
import { Table, Button, Input, Tag, Space, Popconfirm, Card, Select } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import type { TableProps } from 'antd';
import { usePermission } from '../../../shared/hooks/usePermission';
import { PERMISSIONS } from '../../../shared/constants/permissions';
import type { SelectOption } from '../../../shared/types/api';
import branchService from '../../branches/services/branchService';
import type { Department, CreateDepartmentRequest } from '../types';
import { useDepartments } from '../hooks/useDepartments';
import DepartmentForm from './DepartmentForm';

const DepartmentList: FC = () => {
  const { hasPermission } = usePermission();
  const {
    departments,
    loading,
    pagination,
    fetchDepartments,
    createDepartment,
    updateDepartment,
    deleteDepartment,
  } = useDepartments();

  const [searchTerm, setSearchTerm] = useState('');
  const [branchFilter, setBranchFilter] = useState<string | undefined>();
  const [branches, setBranches] = useState<SelectOption[]>([]);
  const [formVisible, setFormVisible] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [editingDepartment, setEditingDepartment] = useState<Department | null>(null);

  useEffect(() => {
    fetchDepartments({ pageNumber: 1, pageSize: 10 });
    branchService
      .getAll({ pageSize: 1000 })
      .then(({ data }) => {
        setBranches(data.data.map((b) => ({ label: b.name, value: b.id })));
      })
      .catch(() => {});
  }, [fetchDepartments]);

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    fetchDepartments({
      searchTerm: value,
      branchId: branchFilter,
      pageNumber: 1,
      pageSize: pagination.pageSize,
    });
  };

  const handleBranchFilter = (value: string | undefined) => {
    setBranchFilter(value);
    fetchDepartments({
      searchTerm,
      branchId: value,
      pageNumber: 1,
      pageSize: pagination.pageSize,
    });
  };

  const handleTableChange = (page: number, pageSize: number) => {
    fetchDepartments({ searchTerm, branchId: branchFilter, pageNumber: page, pageSize });
  };

  const handleCreate = () => {
    setEditingDepartment(null);
    setFormVisible(true);
  };

  const handleEdit = (department: Department) => {
    setEditingDepartment(department);
    setFormVisible(true);
  };

  const handleDelete = async (id: string) => {
    const success = await deleteDepartment(id);
    if (success) {
      fetchDepartments({
        searchTerm,
        branchId: branchFilter,
        pageNumber: pagination.current,
        pageSize: pagination.pageSize,
      });
    }
  };

  const handleFormSubmit = async (values: CreateDepartmentRequest) => {
    setFormLoading(true);
    try {
      let success: boolean;
      if (editingDepartment) {
        success = await updateDepartment(editingDepartment.id, {
          ...values,
          id: editingDepartment.id,
          isActive: editingDepartment.isActive,
        });
      } else {
        success = await createDepartment(values);
      }
      if (success) {
        setFormVisible(false);
        setEditingDepartment(null);
        fetchDepartments({
          searchTerm,
          branchId: branchFilter,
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
    setEditingDepartment(null);
  };

  const columns: TableProps<Department>['columns'] = [
    { title: 'Mã', dataIndex: 'code', key: 'code', width: 120 },
    { title: 'Tên phòng ban', dataIndex: 'name', key: 'name' },
    { title: 'Chi nhánh', dataIndex: 'branchName', key: 'branchName', responsive: ['md'] },
    { title: 'Trưởng phòng', dataIndex: 'managerName', key: 'managerName', responsive: ['lg'] },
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
          {hasPermission(PERMISSIONS.DEPARTMENTS.EDIT) && (
            <Button type="link" icon={<EditOutlined />} onClick={() => handleEdit(record)} />
          )}
          {hasPermission(PERMISSIONS.DEPARTMENTS.DELETE) && (
            <Popconfirm
              title="Xác nhận xóa"
              description="Bạn có chắc chắn muốn xóa phòng ban này?"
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
      title="Quản lý phòng ban"
      extra={
        <Space wrap>
          <Select
            placeholder="Lọc theo chi nhánh"
            allowClear
            style={{ width: 200 }}
            options={branches}
            onChange={handleBranchFilter}
          />
          <Input.Search
            placeholder="Tìm kiếm phòng ban..."
            allowClear
            onSearch={handleSearch}
            style={{ width: 250 }}
          />
          {hasPermission(PERMISSIONS.DEPARTMENTS.CREATE) && (
            <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
              Thêm phòng ban
            </Button>
          )}
        </Space>
      }
    >
      <Table
        columns={columns}
        dataSource={departments}
        rowKey="id"
        loading={loading}
        pagination={{
          current: pagination.current,
          pageSize: pagination.pageSize,
          total: pagination.total,
          showSizeChanger: true,
          showTotal: (total) => `Tổng ${total} phòng ban`,
          onChange: handleTableChange,
        }}
      />

      <DepartmentForm
        open={formVisible}
        department={editingDepartment}
        branches={branches}
        onSubmit={handleFormSubmit}
        onCancel={handleFormCancel}
        loading={formLoading}
      />
    </Card>
  );
};

export default DepartmentList;
