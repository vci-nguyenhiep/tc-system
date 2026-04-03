import { useEffect, type FC } from 'react';
import { Modal, Form, Input, Select, InputNumber } from 'antd';
import type { SelectOption } from '../../../shared/types/api';
import type { Position, CreatePositionRequest } from '../types';

interface PositionFormProps {
  open: boolean;
  position: Position | null;
  departments: SelectOption[];
  onSubmit: (values: CreatePositionRequest) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

const PositionForm: FC<PositionFormProps> = ({
  open,
  position,
  departments,
  onSubmit,
  onCancel,
  loading,
}) => {
  const [form] = Form.useForm<CreatePositionRequest>();

  useEffect(() => {
    if (open) {
      if (position) {
        form.setFieldsValue({
          name: position.name,
          code: position.code,
          description: position.description ?? undefined,
          departmentId: position.departmentId,
          level: position.level ?? undefined,
        });
      } else {
        form.resetFields();
      }
    }
  }, [open, position, form]);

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
      title={position ? 'Chỉnh sửa chức vụ' : 'Thêm chức vụ mới'}
      open={open}
      onOk={handleOk}
      onCancel={onCancel}
      confirmLoading={loading}
      okText={position ? 'Cập nhật' : 'Thêm mới'}
      cancelText="Hủy"
      destroyOnClose
    >
      <Form form={form} layout="vertical" autoComplete="off">
        <Form.Item
          label="Tên chức vụ"
          name="name"
          rules={[{ required: true, message: 'Vui lòng nhập tên chức vụ' }]}
        >
          <Input placeholder="Nhập tên chức vụ" />
        </Form.Item>

        <Form.Item
          label="Mã chức vụ"
          name="code"
          rules={[{ required: true, message: 'Vui lòng nhập mã chức vụ' }]}
        >
          <Input placeholder="Nhập mã chức vụ" />
        </Form.Item>

        <Form.Item label="Mô tả" name="description">
          <Input.TextArea rows={3} placeholder="Nhập mô tả" />
        </Form.Item>

        <Form.Item
          label="Phòng ban"
          name="departmentId"
          rules={[{ required: true, message: 'Vui lòng chọn phòng ban' }]}
        >
          <Select
            placeholder="Chọn phòng ban"
            options={departments}
            showSearch
            filterOption={(input, option) =>
              (option?.label as string)?.toLowerCase().includes(input.toLowerCase()) ?? false
            }
          />
        </Form.Item>

        <Form.Item label="Cấp bậc" name="level">
          <InputNumber
            min={1}
            max={100}
            placeholder="Nhập cấp bậc"
            style={{ width: '100%' }}
          />
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default PositionForm;
