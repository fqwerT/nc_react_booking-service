import { useEffect, useState, useCallback } from "react";
import { Page } from "../../components";
import { Button, Calendar, Flex, Typography } from "antd";
import classes from "./main.module.css";
import { userStore } from "../../store";
import { getBookings, getBookingsByRoomID, getRoomById } from "../../api";
import { CellRenderer } from "./components";
import dayjs from "dayjs";
import { useNavigate } from "react-router";
import { createBooking } from "../../api";
import { useAlert } from "../../app";
import { roomsStore } from "../../store/roomsStore";


export const Main = () => {
  const user = userStore((state) => state.user);
  const [bookings, setBookings] = useState([]);
  const [currentDay, setCurrentDay] = useState(dayjs());
  const alert = useAlert();
  const navigate = useNavigate();
  const rooms = roomsStore((state) => state.rooms);
  const [roomId, setRoomID] = useState("");

  useEffect(() => {
    const getCurrentRoomID = rooms && rooms[0] ? rooms[0].id : "";
    setRoomID(getCurrentRoomID);
  }, [rooms]);

  useEffect(() => {
    getBookingsByRoomID(roomId).then((res) => {
      setBookings(res.data);
    });
  }, [roomId]);

  const handleCreateBooking = useCallback(
    (name, roomNum, period) => {
      const [startDate, endDate] = period;

      const bookingData = {
        guest_name: name,
        room_id: roomNum,
        check_in: startDate,
        check_out: endDate,
      };

      createBooking(bookingData)
        .then((res) => {
          alert.success("Успешно!", "бронь создана");
          // Обновите список броней здесь
          getBookings().then((res) => {
            setBookings(res.data);
          });
        })
        .catch((err) => {
          alert.error(
            "Ошибка!",
            err.response?.data?.detail || "Неизвестная ошибка",
          );
        });
    },
    [alert],
  );

  return (
    <Page>
      <div className={classes.mainPageContent}>
        <div className={classes.bookingsBodyContent}>
          <div className={classes.bookingsCalendar}>
            <Flex justify="space-between" style={{ width: "100%" }}>
              <Flex vertical>
                <Typography.Title level={4}>
                  Комнаты:
                </Typography.Title>
                <Flex dir="row" gap={10}>
                  {rooms.map((room) => {
                    return (
                      <Button
                        key={room.id}
                        color="cyan"
                        variant="filled"
                        style={{ fontSize: "15px", fontWeight: 400 }}
                        onClick={() => setRoomID(room.id)}
                      >
                        {room.name}
                      </Button>
                    );
                  })}
                </Flex>
              </Flex>

            </Flex>

            <div>
              <Calendar
                onSelect={(date) => {
                  setCurrentDay(date);
                }}
                
                cellRender={(date) => {
                  return (
                    <CellRenderer
                      date={date}
                      bookingsList={bookings}
                      createBookingHandler={handleCreateBooking}
                      roomId={roomId}
                    />
                  );
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </Page>
  );
};
