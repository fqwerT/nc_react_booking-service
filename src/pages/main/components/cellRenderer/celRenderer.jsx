import { Typography } from "antd";
import dayjs from "dayjs";
import { useMemo,  } from "react";
import { TIME_FORMAT } from "../../../../app";
import classes from "./celRenderer.module.css";

export const CellRenderer = ({ date, bookingsList = [] }) => {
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

  return (
    <div className={classes.dayEvent}>
      <ul className={classes.eventContainer}>
        {events.slice(0, 2).map((event) => {
          return (
            <li className={classes.badge}>
              <Typography.Text className={classes.badge_text}>
                {dayjs(event.check_in).format(TIME_FORMAT)}/
                {dayjs(event.check_out).format(TIME_FORMAT)}
              </Typography.Text>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
