
import { Layout, Menu, Button } from 'antd';

import {
  DashboardOutlined,
  FileTextOutlined,
  BarChartOutlined,
  LogoutOutlined,
} from '@ant-design/icons';

import {
  Outlet,
  useLocation,
  useNavigate,
} from 'react-router-dom';

const { Header, Content } = Layout;

const MainLayout = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      key: '/dashboard',
      icon: <DashboardOutlined />,
      label: 'Dashboard',
    },
    {
      key: '/readings',
      icon: <FileTextOutlined />,
      label: 'Readings',
    },
    {
      key: '/reports',
      icon: <BarChartOutlined />,
      label: 'Reports',
    },
  ];

  const handleLogout = () => {
    sessionStorage.removeItem('accessToken');
    navigate('/login', { replace: true });
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: '#1677ff',
          padding: '0 24px',
        }}
      >
        <div
          style={{
            color: '#ffffff',
            fontSize: 22,
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
          onClick={() => navigate('/dashboard')}
        >
          Sweety
        </div>

        <Menu
          theme="dark"
          mode="horizontal"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
          style={{
            flex: 1,
            justifyContent: 'center',
            minWidth: 0,
            background: '#1677ff',
          }}
        />

        <Button
          type="primary"
          icon={<LogoutOutlined />}
          onClick={handleLogout}
        >
          Logout
        </Button>
      </Header>

      <Content
        style={{
          padding: 24,
          maxWidth: 1400,
          width: '100%',
          margin: '0 auto',
        }}
      >
        <Outlet />
      </Content>
    </Layout>
  );
};

export default MainLayout;
