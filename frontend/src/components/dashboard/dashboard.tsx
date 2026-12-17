
import { useEffect, useState } from 'react';
import {
  Button,
  Card,
  Col,
  Empty,
  Form,
  InputNumber,
  Modal,
  Popconfirm,
  Row,
  Spin,
  Statistic,
  Table,
  Typography,
  message,
} from 'antd';

import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
} from '@ant-design/icons';

import API from '../../config/axios.config';
import AddReading from './AddReading';

const { Title, Text } = Typography;

interface GlucoseReading {
  glucose_id: number;
  date: string;
  slot: string;
  value: number;
  recordedAt: string;
}

interface DailyReport {
  highest: number | null;
  lowest: number | null;
  average: number | null;
  count: number;
}

const Dashboard = () => {
  const [readings, setReadings] = useState<GlucoseReading[]>([]);
  const [report, setReport] = useState<DailyReport | null>(null);
  const [loading, setLoading] = useState(true);

  const [addModalOpen, setAddModalOpen] = useState(false);

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedReading, setSelectedReading] =
    useState<GlucoseReading | null>(null);

  const [editForm] = Form.useForm();

  // GET TODAY'S DATE
  const getTodayDate = () => {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  };

  // FETCH DASHBOARD DATA
  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      const today = getTodayDate();

      const response = await API.get(
        `/glucose/daily?date=${today}`,
      );

      setReadings(response.data.data.readings || []);
      setReport(response.data.data.summary || null);
    } catch (error: any) {
      message.error(
        error.response?.data?.message || 'Failed to load dashboard data.',
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // OPEN EDIT MODAL
  const handleEdit = (reading: GlucoseReading) => {
    setSelectedReading(reading);

    editForm.setFieldsValue({
      value: reading.value,
    });

    setEditModalOpen(true);
  };

  // UPDATE READING
  const handleUpdate = async (values: { value: number }) => {
    if (!selectedReading) return;

    try {
      const response = await API.put(
        `/glucose/${selectedReading.glucose_id}`,
        values,
      );

      message.success(
        response.data?.message || 'Reading updated successfully.',
      );

      setEditModalOpen(false);
      setSelectedReading(null);
      editForm.resetFields();

      fetchDashboardData();
    } catch (error: any) {
      const errorMessage = error.response?.data?.message;

      message.error(
        Array.isArray(errorMessage)
          ? errorMessage.join(', ')
          : errorMessage || 'Failed to update reading.',
      );
    }
  };

  // DELETE READING
  const handleDelete = async (readingId: number) => {
    try {
      const response = await API.delete(`/glucose/${readingId}`);

      message.success(
        response.data?.message || 'Reading deleted successfully.',
      );

      fetchDashboardData();
    } catch (error: any) {
      const errorMessage = error.response?.data?.message;

      message.error(
        Array.isArray(errorMessage)
          ? errorMessage.join(', ')
          : errorMessage || 'Failed to delete reading.',
      );
    }
  };

  // FORMAT TIME SLOT
  const formatSlot = (slot: string) => {
    return slot
      .replaceAll('_', ' ')
      .toLowerCase()
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  // TABLE COLUMNS
  const columns = [
    {
      title: 'Date',
      dataIndex: 'date',
      key: 'date',
    },
    {
      title: 'Time Slot',
      dataIndex: 'slot',
      key: 'slot',
      render: (slot: string) => formatSlot(slot),
    },
    {
      title: 'Glucose Value',
      dataIndex: 'value',
      key: 'value',
      render: (value: number) => `${value} mg/dL`,
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_: unknown, record: GlucoseReading) => (
        <Row gutter={8} wrap={false}>
          <Col>
            <Button
              type="primary"
              icon={<EditOutlined />}
              onClick={() => handleEdit(record)}
            >
              Edit
            </Button>
          </Col>

          <Col>
            <Popconfirm
              title="Delete this reading?"
              description="This action cannot be undone."
              okText="Delete"
              cancelText="Cancel"
              okButtonProps={{ danger: true }}
              onConfirm={() => handleDelete(record.glucose_id)}
            >
              <Button danger icon={<DeleteOutlined />}>
                Delete
              </Button>
            </Popconfirm>
          </Col>
        </Row>
      ),
    },
  ];

  return (
    <div style={{ padding: 24, background: '#f5f3ff', minHeight: '100vh' }}>
      <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
        <Col>
          <Title level={2}>Dashboard</Title>
          <Text type="secondary">
            Your blood glucose summary for today.
          </Text>
        </Col>

        <Col>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => setAddModalOpen(true)}
          >
            Add Reading
          </Button>
        </Col>
      </Row>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 60 }}>
          <Spin size="large" />
        </div>
      ) : (
        <>
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title="Readings Today"
                  value={report?.count ?? 0}
                  suffix="/ 4"
                />
              </Card>
            </Col>

            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title="Highest Reading"
                  value={report?.highest ?? '-'}
                  suffix={report?.highest != null ? 'mg/dL' : ''}
                />
              </Card>
            </Col>

            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title="Lowest Reading"
                  value={report?.lowest ?? '-'}
                  suffix={report?.lowest != null ? 'mg/dL' : ''}
                />
              </Card>
            </Col>

            <Col xs={24} sm={12} lg={6}>
              <Card>
                <Statistic
                  title="Average Reading"
                  value={report?.average ?? '-'}
                  suffix={report?.average != null ? 'mg/dL' : ''}
                  precision={1}
                />
              </Card>
            </Col>
          </Row>

          <Card style={{ marginTop: 24 }}>
            <Title level={4}>Today's Readings</Title>

            {readings.length > 0 ? (
              <Table
                rowKey="glucose_id"
                columns={columns}
                dataSource={readings}
                pagination={false}
                scroll={{ x: true }}
              />
            ) : (
              <Empty description="No glucose readings recorded today." />
            )}
          </Card>
        </>
      )}

      {/* EDIT READING MODAL */}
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
        <Form
          form={editForm}
          layout="vertical"
          onFinish={handleUpdate}
        >
          <Form.Item label="Date">
            <Text>{selectedReading?.date}</Text>
          </Form.Item>

          <Form.Item label="Time Slot">
            <Text>
              {selectedReading ? formatSlot(selectedReading.slot) : ''}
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
            ]}
          >
            <InputNumber
              precision={0}
              style={{ width: '100%' }}
              placeholder="Enter glucose value"
            />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              Update Reading
            </Button>
          </Form.Item>
        </Form>
      </Modal>

      {/* ADD READING MODAL */}
      <AddReading
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onSuccess={fetchDashboardData}
      />
    </div>
  );
};

export default Dashboard;
