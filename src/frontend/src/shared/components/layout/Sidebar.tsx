import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu } from 'antd';
import {
  DashboardOutlined,
  UserOutlined,
  ClockCircleOutlined,
  CalendarOutlined,
  DollarOutlined,
  AimOutlined,
  BookOutlined,
  ToolOutlined,
  ApartmentOutlined,
  BankOutlined,
  TeamOutlined,
  IdcardOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { ROUTES } from '../../constants/routes';

type MenuItem = Required<MenuProps>['items'][number];

const ORG_ROUTES = [ROUTES.BRANCHES, ROUTES.DEPARTMENTS, ROUTES.POSITIONS];

const menuItems: MenuItem[] = [
  {
    key: ROUTES.DASHBOARD,
    icon: <DashboardOutlined />,
    label: 'Dashboard',
  },
  {
    key: 'organization',
    icon: <ApartmentOutlined />,
    label: 'Cấu trúc tổ chức',
    children: [
      { key: ROUTES.BRANCHES, icon: <BankOutlined />, label: 'Chi nhánh' },
      { key: ROUTES.DEPARTMENTS, icon: <TeamOutlined />, label: 'Phòng ban' },
      { key: ROUTES.POSITIONS, icon: <IdcardOutlined />, label: 'Chức vụ' },
    ],
  },
  {
    key: ROUTES.EMPLOYEES,
    icon: <UserOutlined />,
    label: 'Nhân sự',
  },
  {
    key: ROUTES.ATTENDANCE,
    icon: <ClockCircleOutlined />,
    label: 'Chấm công',
  },
  {
    key: ROUTES.LEAVE,
    icon: <CalendarOutlined />,
    label: 'Nghỉ phép',
  },
  {
    key: ROUTES.PAYROLL,
    icon: <DollarOutlined />,
    label: 'Lương',
  },
  {
    key: ROUTES.KPI,
    icon: <AimOutlined />,
    label: 'KPI',
  },
  {
    key: ROUTES.TRAINING,
    icon: <BookOutlined />,
    label: 'Đào tạo',
  },
  {
    key: ROUTES.ASSETS,
    icon: <ToolOutlined />,
    label: 'Tài sản',
  },
];

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isOrgRoute = ORG_ROUTES.some((r) => location.pathname.startsWith(r));
  const [openKeys, setOpenKeys] = useState<string[]>(isOrgRoute ? ['organization'] : []);

  useEffect(() => {
    if (ORG_ROUTES.some((r) => location.pathname.startsWith(r))) {
      setOpenKeys((prev) => (prev.includes('organization') ? prev : [...prev, 'organization']));
    }
  }, [location.pathname]);

  const allRouteKeys = Object.values(ROUTES).filter((r) => r !== ROUTES.LOGIN);
  const selectedKey =
    allRouteKeys.find(
      (key) => location.pathname === key || (key !== '/' && location.pathname.startsWith(key)),
    ) || ROUTES.DASHBOARD;

  const handleMenuClick: MenuProps['onClick'] = ({ key }) => {
    navigate(key);
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div
        style={{
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderBottom: '1px solid rgba(0,0,0,0.06)',
        }}
      >
        <h2 style={{ margin: 0, color: '#1677ff', fontSize: 20, fontWeight: 700 }}>HRM System</h2>
      </div>
      <Menu
        mode="inline"
        selectedKeys={[selectedKey]}
        openKeys={openKeys}
        onOpenChange={setOpenKeys}
        items={menuItems}
        onClick={handleMenuClick}
        style={{ flex: 1, borderRight: 0 }}
      />
    </div>
  );
};

export default Sidebar;
