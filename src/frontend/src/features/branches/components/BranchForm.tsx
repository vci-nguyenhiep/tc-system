import { useEffect, type FC } from 'react';
import { Modal, Form, Input } from 'antd';
import type { Branch, CreateBranchRequest } from '../types';

interface BranchFormProps {
  open: boolean;
  branch: Branch | null;
  onSubmit: (values: CreateBranchRequest) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

const BranchForm: FC<BranchFormProps> = ({ open, branch, onSubmit, onCancel, loading }) => {
  const [form] = Form.useForm<CreateBranchRequest>();

  useEffect(() => {
    if (open) {
      if (branch) {
        form.setFieldsValue({
          name: branch.name,
          code: branch.code,
          address: branch.address ?? undefined,
          phoneNumber: branch.phoneNumber ?? undefined,
          email: branch.email ?? undefined,
        });
      } else {
        form.resetFields();
      }
    }
  }, [open, branch, form]);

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
      title={branch ? 'Chỉnh sửa chi nhánh' : 'Thêm chi nhánh mới'}
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      confirmLoading={loading}
      okText={branch ? 'Cập nhật' : 'Thêm mới'}
      cancelText="Hủy"
      destroyOnClose
    >
      <Form form={form} layout="vertical" autoComplete="off">
        <Form.Item
          label="Tên chi nhánh"
          name="name"
          rules={[{ required: true, message: 'Vui lòng nhập tên chi nhánh' }]}
        >
          <Input placeholder="Nhập tên chi nhánh" />
        </Form.Item>

        <Form.Item
          label="Mã chi nhánh"
          name="code"
          rules={[{ required: true, message: 'Vui lòng nhập mã chi nhánh' }]}
        >
          <Input placeholder="Nhập mã chi nhánh" />
        </Form.Item>

        <Form.Item label="Địa chỉ" name="address">
          <Input placeholder="Nhập địa chỉ" />
        </Form.Item>

        <Form.Item label="Số điện thoại" name="phoneNumber">
          <Input placeholder="Nhập số điện thoại" />
        </Form.Item>

        <Form.Item
          label="Email"
          name="email"
          rules={[{ type: 'email', message: 'Email không hợp lệ' }]}
        >
          <Input placeholder="Nhập email" />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default BranchForm;
