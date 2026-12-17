
import { useEffect, useState } from 'react';

import {
  Card,
  Col,
  DatePicker,
  Empty,
  Row,
  Spin,
  Statistic,
  Table,
  Tag,
  Typography,
  message,
  Space,
} from 'antd';

import dayjs from 'dayjs';

import API from '../../config/axios.config';

const { Title, Text } = Typography;

interface GlucoseReading {
  glucose_id: number;
  date: string;
  slot: string;
  value: number;
  recordedAt?: string;
}

interface ReportStats {
  date?: string;
  startDate?: string;
  endDate?: string;
  highest: number | null;
  lowest: number | null;
  average: number | null;
  count: number;
  message?: string;
  readings?: GlucoseReading[];
}

interface ReportsData {
  daily: ReportStats;
  monthToDate: ReportStats;
  monthly: ReportStats;
}

const slotLabels: Record<string, string> = {
  MORNING: 'Morning (Fasting)',
  AFTER_BREAKFAST: 'After Breakfast',
  AFTER_LUNCH: 'After Lunch',
  AFTER_DINNER: 'After Dinner',
};

const Reports = () => {
  const [selectedDate, setSelectedDate] = useState(dayjs());
  const [reports, setReports] = useState<ReportsData | null>(null);
  const [loading, setLoading] = useState(false);

  // Fetch all three reports
  const fetchReports = async (date: string) => {
    try {
      setLoading(true);

      const response = await API.get(
        `/glucose/reports?date=${date}`,
      );

      setReports(response.data.data);
    } catch (error: any) {
      const errorMessage = error.response?.data?.message;

      message.error(
        Array.isArray(errorMessage)
          ? errorMessage.join(', ')
          : errorMessage || 'Failed to fetch glucose reports.',
      );
    } finally {
      setLoading(false);
    }
  };

  // Fetch reports when the page loads
  useEffect(() => {
    fetchReports(selectedDate.format('YYYY-MM-DD'));
  }, []);

  // Handle date selection
  const handleDateChange = (date: any) => {
    if (!date) return;

    setSelectedDate(date);
    fetchReports(date.format('YYYY-MM-DD'));
  };

  // Format report date range
  const formatDateRange = (report: ReportStats) => {
    if (report.date) {
      return dayjs(report.date).format('DD MMM YYYY');
    }

    if (report.startDate && report.endDate) {
      return `${dayjs(report.startDate).format('DD MMM')} - ${dayjs(
        report.endDate,
      ).format('DD MMM YYYY')}`;
    }

    return '';
  };

  // Reusable summary cards
  const renderSummary = (report: ReportStats) => (
    <Row gutter={[16, 16]}>
      <Col xs={12} md={6}>
        <Card>
          <Statistic
            title="Highest"
            value={report.highest ?? '-'}
            suffix={report.highest !== null ? 'mg/dL' : ''}
          />
        </Card>
      </Col>

      <Col xs={12} md={6}>
        <Card>
          <Statistic
            title="Lowest"
            value={report.lowest ?? '-'}
            suffix={report.lowest !== null ? 'mg/dL' : ''}
          />
        </Card>
      </Col>

      <Col xs={12} md={6}>
        <Card>
          <Statistic
            title="Average"
            value={report.average ?? '-'}
            precision={report.average !== null ? 1 : undefined}
            suffix={report.average !== null ? 'mg/dL' : ''}
          />
        </Card>
      </Col>

      <Col xs={12} md={6}>
        <Card>
          <Statistic
            title="Total Readings"
            value={report.count}
          />
        </Card>
      </Col>
    </Row>
  );

  const columns = [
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
  ];

  return (
    <div>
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
            Glucose Reports
          </Title>

          <Text type="secondary">
            View your daily and monthly glucose statistics.
          </Text>
        </div>

        <DatePicker
          value={selectedDate}
          format="YYYY-MM-DD"
          disabledDate={(current) =>
            current && current.isAfter(dayjs(), 'day')
          }
          onChange={handleDateChange}
        />
      </Space>

      <Spin spinning={loading}>
        {reports && (
          <Space
            direction="vertical"
            size="large"
            style={{ width: '100%' }}
          >
            {/* Daily Report */}
            <Card>
              <Title level={4}>Daily Report</Title>

              <Text type="secondary">
                {formatDateRange(reports.daily)}
              </Text>

              {renderSummary(reports.daily)}

              <Title level={5} style={{ marginTop: 24 }}>
                Daily Readings
              </Title>

              {reports.daily.count > 0 ? (
                <Table
                  rowKey="glucose_id"
                  columns={columns}
                  dataSource={reports.daily.readings || []}
                  pagination={false}
                />
              ) : (
                <Empty
                  description="No glucose readings found for this date."
                />
              )}
            </Card>

            {/* Month-to-date Report */}
            <Card>
              <Title level={4}>Month-to-date Report</Title>

              <Text type="secondary">
                {formatDateRange(reports.monthToDate)}
              </Text>

              {renderSummary(reports.monthToDate)}

              {reports.monthToDate.count === 0 && (
                <Empty
                  description="No glucose readings found for this period."
                />
              )}
            </Card>

            {/* Previous Month Report */}
            <Card>
              <Title level={4}>Previous Month Report</Title>

              <Text type="secondary">
                {formatDateRange(reports.monthly)}
              </Text>

              {renderSummary(reports.monthly)}

              {reports.monthly.count === 0 && (
                <Empty
                  description="No glucose readings found for this period."
                />
              )}
            </Card>
          </Space>
        )}
      </Spin>
    </div>
  );
};

export default Reports;
