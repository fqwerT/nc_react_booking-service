import { useEffect, useState } from "react";
import { Page, UserProfile } from "../../components";
import { Calendar, Typography } from "antd";
import classes from "./main.module.css";
import { userStore } from "../../store";
import { getBookings } from "../../api";
import { BookingsMenu, CellRenderer } from "./components";
import dayjs from "dayjs";
import { useNavigate } from "react-router";

export const Main = () => {
  const user = userStore((state) => state.user);
  const [bookings, setBookings] = useState([]);
  const [currentDay, setCurrentDay] = useState(dayjs());
  const [isRefetch, setIsRefetch] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    getBookings().then((res) => {
      setBookings(res.data);
    });
  }, [isRefetch]);

  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    navigate("/login");
  };

  return (
    <Page>
      <div className={classes.mainPageContent}>
        <div className={classes.mainPageHeader}>
          {user && (
            <UserProfile
              name={user?.full_name}
              surname={user?.email}
              onLogout={handleLogout}
            />
          )}
        </div>

        <div className={classes.bookingsBodyContent}>
          <BookingsMenu
            currentDay={currentDay}
            bookings={bookings}
            isRefetch={setIsRefetch}
          />
          {/* Календарь бронирования */}
          <div className={classes.bookingsCalendar}>
            <Typography.Title level={3}>
              Календарь бронирования
            </Typography.Title>
            <div>
              <Calendar
                onSelect={(date) => {
                  setCurrentDay(date);
                }}
                cellRender={(date) => {
                  return <CellRenderer date={date} bookingsList={bookings} />;
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </Page>
  );
};
