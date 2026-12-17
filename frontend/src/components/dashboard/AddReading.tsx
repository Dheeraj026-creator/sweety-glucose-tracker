
import { useState } from 'react';
import {
  Button,
  DatePicker,
  Form,
  InputNumber,
  Modal,
  Select,
  message,
} from 'antd';

import dayjs from 'dayjs';
import API from '../../config/axios.config';

interface AddReadingProps {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

interface AddReadingForm {
  date: any;
  slot: string;
  value: number;
}

const AddReading = ({ open, onClose, onSuccess }: AddReadingProps) => {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values: AddReadingForm) => {
    try {
      setLoading(true);

      const payload = {
        date: values.date.format('YYYY-MM-DD'),
        slot: values.slot,
        value: values.value,
      };

      const response = await API.post('/glucose', payload);

      message.success(
        response.data?.message || 'Glucose reading added successfully.',
      );

      form.resetFields();
      onClose();
      onSuccess();
    } catch (error: any) {
      const errorMessage = error.response?.data?.message;

      message.error(
        Array.isArray(errorMessage)
          ? errorMessage.join(', ')
          : errorMessage || 'Failed to add glucose reading.',
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    form.resetFields();
    onClose();
  };

  return (
    <Modal
      title="Add Glucose Reading"
      open={open}
      onCancel={handleCancel}
      footer={null}
      destroyOnHidden
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
      >
        <Form.Item
          label="Date"
          name="date"
          rules={[
            { required: true, message: 'Please select a date.' },
          ]}
        >
          <DatePicker
            style={{ width: '100%' }}
            format="YYYY-MM-DD"
            disabledDate={(current) =>
              !current || !current.isSame(dayjs(), 'day')
            }
          />
        </Form.Item>

        <Form.Item
          label="Time Slot"
          name="slot"
          rules={[
            { required: true, message: 'Please select a time slot.' },
          ]}
        >
          <Select
            placeholder="Select time slot"
            options={[
              { label: 'Morning (Fasting)', value: 'MORNING' },
              { label: 'After Breakfast', value: 'AFTER_BREAKFAST' },
              { label: 'After Lunch', value: 'AFTER_LUNCH' },
              { label: 'After Dinner', value: 'AFTER_DINNER' },
            ]}
          />
        </Form.Item>

        <Form.Item
          label="Glucose Value (mg/dL)"
          name="value"
          rules={[
            {
              required: true,
              message: 'Please enter a glucose value.',
            },
          ]}
        >
          <InputNumber
            style={{ width: '100%' }}
            placeholder="Enter glucose value"
            precision={0}
          />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            block
            loading={loading}
          >
            Add Reading
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default AddReading;
