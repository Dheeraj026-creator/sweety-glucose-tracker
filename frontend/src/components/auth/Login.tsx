
import { Button, Card, Form, Input, message, Typography } from 'antd';
import { MailOutlined, LockOutlined } from '@ant-design/icons';
import { Link, useNavigate } from 'react-router-dom';
import API from '../../config/axios.config';

const { Title, Text } = Typography;

interface LoginForm {
  email: string;
  password: string;
}

const Login = () => {
  const navigate = useNavigate();

  const onFinish = async (values: LoginForm) => {
    try {
      const response = await API.post('/users/login', values);

      // Adjust this path if your backend response is nested differently.
      const accessToken =
        response.data?.data?.accessToken ??
        response.data?.accessToken;

      if (!accessToken) {
        message.error('Access token was not returned by the server.');
        return;
      }

      sessionStorage.setItem('accessToken', accessToken);

      message.success(
        response.data?.message || 'Login successful!',
      );

      navigate('/dashboard');
    } catch (error: any) {
      message.error(
        error.response?.data?.message || 'Invalid email or password.',
      );
    }
  };

  return (
    <div style={styles.container}>
      <Card style={styles.card}>
        <Title level={2} style={{ textAlign: 'center' }}>
          Welcome Back
        </Title>

        <Text type="secondary">
          Login to manage your glucose readings.
        </Text>

        <Form
          layout="vertical"
          onFinish={onFinish}
          style={{ marginTop: 25 }}
        >
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: 'Please enter your email.' },
              { type: 'email', message: 'Please enter a valid email.' },
            ]}
          >
            <Input prefix={<MailOutlined />} placeholder="Enter your email" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[
              { required: true, message: 'Please enter your password.' },
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Enter your password"
            />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              Login
            </Button>
          </Form.Item>
        </Form>

        <div style={{ textAlign: 'center' }}>
          Don't have an account? <Link to="/register">Register</Link>
        </div>
      </Card>
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: '#f5f3ff',
    padding: 20,
  },
  card: {
    width: '100%',
    maxWidth: 430,
    borderRadius: 12,
  },
};

export default Login;
