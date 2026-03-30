import { Outlet, useNavigate } from "react-router";
import { AuthProvider } from "../../proividers";
import { AlertProvider } from "../context";
import { Flex, Button, Layout, Space } from "antd";
import {
  CalendarOutlined,
  HomeOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { userStore } from "../../store";
import { UserProfile } from "../../components";
const { Header } = Layout;
export const HeaderUi = () => {
  const user = userStore((state) => state.user);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    navigate("/login");
  };
  return (
    <Header
      style={{
        width: "100%",
        padding: "0 24px",
        background: "#fff",
        borderBottom: "1px solid #f0f0f0",
      }}
    >
      <Flex justify="space-between" align="center" style={{ height: "100%" }}>
        <div style={{ fontSize: "18px", fontWeight: "bold" }}></div>

        {user && (
          <Flex gap={24} align="center">
            <Space size="middle">
              <Button
                type="text"
                icon={<CalendarOutlined />}
                onClick={() => navigate(`/bookings`)}
              >
                Новая бронь
              </Button>
              <Button
                type="text"
                icon={<CalendarOutlined />}
                onClick={() => navigate(`/bookings/${user.id}`)}
              >
                Мои бронирования
              </Button>

              <Button
                type="text"
                icon={<HomeOutlined />}
                onClick={() => navigate(`/rooms`)}
              >
                Комнаты
              </Button>
            </Space>

            <UserProfile
              name={user?.full_name}
              surname={user?.email}
              id={user?.id}
              onLogout={handleLogout}
              avatar={user?.avatar}
              icon={<UserOutlined />}
            />
          </Flex>
        )}
      </Flex>
    </Header>
  );
};

export const App = () => {
  return (
    <AuthProvider>
      <AlertProvider>
        <Flex style={{ width: "100%" }}>
          <HeaderUi />
        </Flex>
        <Outlet />
      </AlertProvider>
    </AuthProvider>
  );
};
