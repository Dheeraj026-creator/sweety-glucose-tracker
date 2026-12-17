
import { useEffect, useState } from 'react';

import {
  Button,
  Card,
  DatePicker,
  Empty,
  Form,
  InputNumber,
  Modal,
  Popconfirm,
  Space,
  Spin,
  Table,
  Tag,
  Typography,
  message,
} from 'antd';

import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  ClearOutlined,
} from '@ant-design/icons';

import dayjs from 'dayjs';

import API from '../../config/axios.config';
import AddReading from './AddReading';

const { Title, Text } = Typography;

interface GlucoseReading {
  glucose_id: number;
  date: string;
  slot: string;
  value: number;
  recordedAt?: string;
}

interface EditReadingForm {
  value: number;
}

const slotLabels: Record<string, string> = {
  MORNING: 'Morning (Fasting)',
  AFTER_BREAKFAST: 'After Breakfast',
  AFTER_LUNCH: 'After Lunch',
  AFTER_DINNER: 'After Dinner',
};

const Readings = () => {
  const [readings, setReadings] = useState<GlucoseReading[]>([]);
  const [loading, setLoading] = useState(false);

  const [addModalOpen, setAddModalOpen] = useState(false);

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedReading, setSelectedReading] =
    useState<GlucoseReading | null>(null);

  const [filterDate, setFilterDate] = useState<any>(null);

  const [editForm] = Form.useForm();

  // Fetch all readings or readings for a selected date
  const fetchReadings = async (date?: string) => {
    try {
      setLoading(true);

      const response = date
        ? await API.get(`/glucose/daily?date=${date}`)
        : await API.get('/glucose');

      const data = response.data?.data;

      // Supports both an array response and an object containing readings.
      const readingList = Array.isArray(data)
        ? data
        : data?.readings || [];

      setReadings(readingList);
    } catch (error: any) {
      const errorMessage = error.response?.data?.message;

      message.error(
        Array.isArray(errorMessage)
          ? errorMessage.join(', ')
          : errorMessage || 'Failed to fetch glucose readings.',
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch all readings when the page loads
  useEffect(() => {
    fetchReadings();
  }, []);

  // Apply date filter
  const handleDateFilter = (date: any) => {
    setFilterDate(date);

    if (date) {
      fetchReadings(date.format('YYYY-MM-DD'));
    } else {
      fetchReadings();
    }
  };

  // Open edit modal
  const handleEdit = (reading: GlucoseReading) => {
    setSelectedReading(reading);

    editForm.setFieldsValue({
      value: reading.value,
    });

    setEditModalOpen(true);
  };

  // Update reading
  const handleUpdate = async (values: EditReadingForm) => {
    if (!selectedReading) return;

    try {
      setLoading(true);

      const response = await API.put(
        `/glucose/${selectedReading.glucose_id}`,
        {
          value: values.value,
        },
      );

      message.success(
        response.data?.message || 'Glucose reading updated successfully.',
      );

      setEditModalOpen(false);
      setSelectedReading(null);
      editForm.resetFields();

      await fetchReadings(
        filterDate ? filterDate.format('YYYY-MM-DD') : undefined,
      );
    } catch (error: any) {
      const errorMessage = error.response?.data?.message;

      message.error(
        Array.isArray(errorMessage)
          ? errorMessage.join(', ')
          : errorMessage || 'Failed to update glucose reading.',
      );
    } finally {
      setLoading(false);
    }
  };

  // Delete reading
  const handleDelete = async (readingId: number) => {
    try {
      setLoading(true);

      const response = await API.delete(`/glucose/${readingId}`);

      message.success(
        response.data?.message || 'Glucose reading deleted successfully.',
      );

      await fetchReadings(
        filterDate ? filterDate.format('YYYY-MM-DD') : undefined,
      );
    } catch (error: any) {
      const errorMessage = error.response?.data?.message;

      message.error(
        Array.isArray(errorMessage)
          ? errorMessage.join(', ')
          : errorMessage || 'Failed to delete glucose reading.',
      );
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    {
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
      render: (date: string) => dayjs(date).format('DD MMM YYYY'),
    },
    {
      title: 'Time Slot',
      dataIndex: 'slot',
      key: 'slot',
      render: (slot: string) => (
        <Tag color="blue">
          {slotLabels[slot] || slot}
        </Tag>
      ),
    },
    {
      title: 'Glucose Value',
      dataIndex: 'value',
      key: 'value',
      render: (value: number) => (
        <Text strong>{value} mg/dL</Text>
      ),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: any, record: GlucoseReading) => (
        <Space>
          <Button
            type="primary"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            Edit
          </Button>

          <Popconfirm
            title="Delete this reading?"
            description="Are you sure you want to delete this reading?"
            onConfirm={() => handleDelete(record.glucose_id)}
            okText="Yes"
            cancelText="No"
          >
            <Button
              danger
              icon={<DeleteOutlined />}
            >
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <>
      <Card>
        <Space
          style={{
            width: '100%',
            justifyContent: 'space-between',
            marginBottom: 24,
          }}
          wrap
        >
          <div>
            <Title level={3} style={{ margin: 0 }}>
              Glucose Readings
            </Title>

            <Text type="secondary">
              View and manage your glucose reading history.
            </Text>
          </div>

          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setAddModalOpen(true)}
          >
            Add Reading
          </Button>
        </Space>

        <Space
          style={{ marginBottom: 20 }}
          wrap
        >
          <DatePicker
            placeholder="Filter by date"
            format="YYYY-MM-DD"
            value={filterDate}
            disabledDate={(current) =>
              current && current.isAfter(dayjs(), 'day')
            }
            onChange={handleDateFilter}
            allowClear
          />

          <Button
            icon={<ClearOutlined />}
            onClick={() => handleDateFilter(null)}
          >
            Clear Filter
          </Button>
        </Space>

        <Spin spinning={loading}>
          <Table
            rowKey="glucose_id"
            columns={columns}
            dataSource={readings}
            pagination={{
              pageSize: 5,
              showSizeChanger: true,
              pageSizeOptions: ['5', '10', '20'],
            }}
            locale={{
              emptyText: (
                <Empty
                  description={
                    filterDate
                      ? 'No readings found for this date.'
                      : 'No glucose readings available.'
                  }
                />
              ),
          }}
          />
        </Spin>
      </Card>

      {/* Add Reading Modal */}
      <AddReading
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onSuccess={() =>
          fetchReadings(
            filterDate ? filterDate.format('YYYY-MM-DD') : undefined,
          )
        }
      />

      {/* Edit Reading Modal */}
      <Modal
        title="Edit Glucose Reading"
        open={editModalOpen}
        onCancel={() => {
          setEditModalOpen(false);
          setSelectedReading(null);
          editForm.resetFields();
        }}
        footer={null}
        destroyOnHidden
      >
        {selectedReading && (
          <Form
            form={editForm}
            layout="vertical"
            onFinish={handleUpdate}
          >
            <Form.Item label="Date">
              <Text strong>
                {dayjs(selectedReading.date).format('DD MMM YYYY')}
              </Text>
            </Form.Item>

            <Form.Item label="Time Slot">
              <Text strong>
                {slotLabels[selectedReading.slot] ||
                  selectedReading.slot}
              </Text>
            </Form.Item>

            <Form.Item
              label="Glucose Value (mg/dL)"
              name="value"
              rules={[
                {
                  required: true,
                  message: 'Please enter a glucose value.',
                },
                {
                  type: 'number',
                  min: 40,
                  max: 600,
                  message: 'Value must be between 40 and 600 mg/dl.',
                },
              ]}
            >
              <InputNumber
                style={{ width: '100%' }}
                min={40}
                max={600}
                precision={0}
                placeholder="Enter glucose value"
              />
            </Form.Item>

            <Form.Item>
              <Button
                type="primary"
                htmlType="submit"
                block
                loading={loading}
              >
                Update Reading
              </Button>
            </Form.Item>
          </Form>
        )}
      </Modal>
    </>
  );
};

export default Readings;
