import { Badge, Tooltip, Typography } from "antd";
import dayjs from "dayjs";
import { useMemo, useState } from "react";
import { TIME_FORMAT } from "../../../../app";
import classes from "./celRenderer.module.css";
import { CreateBooking } from "../createBooking";
import { Popover } from 'antd'; 

export const CellRenderer = ({
  date,
  bookingsList = [],
  createBookingHandler = () => {},
  roomId = "",
}) => {
  const [open, setOpen] = useState(false);

  const events = useMemo(() => {
    const currentEvents =
      bookingsList.filter((booking) => {
        const bookingYear = dayjs(booking.check_in).get("year");
        const bookingDate = dayjs(booking.check_in).get("date");
        const bookingMonth = dayjs(booking.check_in).get("month");

        const year = dayjs(date).get("year");
        const day = dayjs(date).get("date");
        const month = dayjs(date).get("month");

        const isDatesEqual =
          bookingYear === year && bookingDate === day && bookingMonth === month;

        return isDatesEqual;
      }) || [];

    return bookingsList.length ? currentEvents : [];
  }, [date, bookingsList]);

  const handleOpenChange = (newOpen) => {
    setOpen(newOpen);
  };
  return (
    <Popover
      content={
        <div className={classes.createBookingContainer}>
          <CreateBooking
            handleCreateBooking={(name, roomID, period) => {
              createBookingHandler(name, roomID, period);
              setOpen(false);
            }}
            roomId={roomId}
          />
        </div>
      }
      trigger="click"
      styles={{ container: { width: "300px", height: "200px" } }}
      open={open}
      onOpenChange={handleOpenChange}
      placement="rightTop"
    >
      <div className={classes.dayEvent}>
        <ul className={classes.eventContainer}>
          {events.slice(0, 2).map((event, index) => {
            return (
              <Tooltip title={`Забронированно ${event.guest_name}`}>
                <Badge
                  status={event.status === "confirmed" ? "success" : "error"}
                  text={`${dayjs(event.check_in).format(TIME_FORMAT)} - ${dayjs(event.check_out).format(TIME_FORMAT)}`}
                />
              </Tooltip>
            );
          })}
          {events.length > 2 && (
            <li className={classes.moreEvents}>+{events.length - 2}</li>
          )}
        </ul>
      </div>
    </Popover>
  );
};
