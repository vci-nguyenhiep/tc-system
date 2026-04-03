import { Card, Col, Row, Statistic } from 'antd';
import { TeamOutlined, ClockCircleOutlined, CalendarOutlined, DollarOutlined } from '@ant-design/icons';

const DashboardPage = () => {
  return (
    <div>
      <h2 style={{ marginBottom: 24 }}>Dashboard</h2>
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic title="Tổng nhân viên" value={0} prefix={<TeamOutlined />} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic title="Đang chấm công" value={0} prefix={<ClockCircleOutlined />} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic title="Đơn nghỉ phép chờ duyệt" value={0} prefix={<CalendarOutlined />} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic title="Bảng lương tháng này" value={0} prefix={<DollarOutlined />} suffix="VNĐ" />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default DashboardPage;
