import { Button, Typography } from "antd";
import { DATE_FORMAT, TIME_FORMAT, useAlert } from "../../../../app";
import { useState, useCallback } from "react";
import { createBooking } from "../../../../api";
import dayjs from "dayjs";
import bookingStyles from "./bookingsMenu.module.css";
import { CreateBooking } from "../createBooking";

export const BookingsMenu = ({ currentDay, bookings,isRefetch }) => {
  const [isBookingModalActive, setisBookingModalActive] = useState(false);
  const alert = useAlert();

  const handleCreateBooking = useCallback(
    (name, roomNum, period) => {
      const [startDate, endDate] = period;

      const bookingData = {
        guest_name: name,
        room_number: roomNum,
        check_in: startDate,
        check_out: endDate,
      };
      createBooking(bookingData)
        .then((res) => {
          alert.success("Успешно!", "бронь создана");
          isRefetch(true);
        })
        .catch((err) => {
          alert.error("Ошибка!", err.response.data.detail);
        });
    },
    [currentDay],
  );

  return (
    <div className={bookingStyles.periodBookingsList}>
      <div className={bookingStyles.bookingsContainer}>
        {bookings.map((booking) => {
          return (
            <div className={bookingStyles.booking}>
              <Typography.Title level={3}>
                {dayjs(booking.check_in).format(DATE_FORMAT)}
              </Typography.Title>
              <Typography.Text>
                {dayjs(booking.check_in).format(TIME_FORMAT)}/
                {dayjs(booking.check_out).format(TIME_FORMAT)}
              </Typography.Text>
              <Typography.Title level={4}>
                команата - {booking.room_number}
              </Typography.Title>
            </div>
          );
        })}
      </div>
      <Button onClick={() => setisBookingModalActive((prev) => !prev)}>
        Создать бронь
      </Button>

      <CreateBooking
        isActive={isBookingModalActive}
        handleCreateBooking={handleCreateBooking}
      />
    </div>
  );
};
