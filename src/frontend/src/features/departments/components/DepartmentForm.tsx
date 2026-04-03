import { useEffect, type FC } from 'react';
import { Modal, Form, Input, Select } from 'antd';
import type { SelectOption } from '../../../shared/types/api';
import type { Department, CreateDepartmentRequest } from '../types';

interface DepartmentFormProps {
  open: boolean;
  department: Department | null;
  branches: SelectOption[];
  onSubmit: (values: CreateDepartmentRequest) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

const DepartmentForm: FC<DepartmentFormProps> = ({
  open,
  department,
  branches,
  onSubmit,
  onCancel,
  loading,
}) => {
  const [form] = Form.useForm<CreateDepartmentRequest>();

  useEffect(() => {
    if (open) {
      if (department) {
        form.setFieldsValue({
          name: department.name,
          code: department.code,
          description: department.description ?? undefined,
          branchId: department.branchId,
          managerId: department.managerId ?? undefined,
        });
      } else {
        form.resetFields();
      }
    }
  }, [open, department, form]);

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      await onSubmit(values);
    } catch {
      // validation failed
    }
  };

  return (
    <Modal
      title={department ? 'Chỉnh sửa phòng ban' : 'Thêm phòng ban mới'}
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      confirmLoading={loading}
      okText={department ? 'Cập nhật' : 'Thêm mới'}
      cancelText="Hủy"
      destroyOnClose
    >
      <Form form={form} layout="vertical" autoComplete="off">
        <Form.Item
          label="Tên phòng ban"
          name="name"
          rules={[{ required: true, message: 'Vui lòng nhập tên phòng ban' }]}
        >
          <Input placeholder="Nhập tên phòng ban" />
        </Form.Item>

        <Form.Item
          label="Mã phòng ban"
          name="code"
          rules={[{ required: true, message: 'Vui lòng nhập mã phòng ban' }]}
        >
          <Input placeholder="Nhập mã phòng ban" />
        </Form.Item>

        <Form.Item label="Mô tả" name="description">
          <Input.TextArea rows={3} placeholder="Nhập mô tả" />
        </Form.Item>

        <Form.Item
          label="Chi nhánh"
          name="branchId"
          rules={[{ required: true, message: 'Vui lòng chọn chi nhánh' }]}
        >
          <Select
            placeholder="Chọn chi nhánh"
            options={branches}
            showSearch
            filterOption={(input, option) =>
              (option?.label as string)?.toLowerCase().includes(input.toLowerCase()) ?? false
            }
          />
        </Form.Item>

        <Form.Item label="Trưởng phòng" name="managerId">
          <Input placeholder="Nhập ID trưởng phòng (tùy chọn)" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default DepartmentForm;
