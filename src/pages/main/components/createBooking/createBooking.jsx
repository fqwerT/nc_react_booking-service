import { Button, Select, Input } from "antd";
import { BOOKING_TIME_PERIODS, BOOKINGS_ROOMS } from "../../../../app";
import { useState } from "react";
import classes from "../../main.module.css";
import { TimePicker } from "antd";

export const CreateBooking = ({ isActive, handleCreateBooking }) => {
  const [name, setName] = useState("");
  const [roomNum, setRoomNum] = useState(null);
  const [timeRange, setTimeRange] = useState(null);

  const validateTimeRange = (times) => {
    if (!times || times.length < 2) return false;

    const [start, end] = times;
    const duration = end.diff(start, "minute");

    return duration >= 30 && duration <= 24 * 60; 
  };

  const createBooking = () => {
    const validatedTime = validateTimeRange(timeRange);
    if (validatedTime) {
      handleCreateBooking(name, roomNum, timeRange);
    } else {
      alert.error("Ошибка!", "Выберите промежуток от 30 минут до 24 часов");
    }
  };

  return isActive ? (
    <div className={classes.createBookingForm}>
      <Input
        type={"text"}
        placeholder="ФИО"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <Select
        placeholder="Номер команты для бронирования"
        onChange={(value) => setRoomNum(value)}
      >
        {BOOKINGS_ROOMS.map((room) => {
          return <Select.Option key={room}>{room}</Select.Option>;
        })}
      </Select>

      <TimePicker.RangePicker
        format="HH:mm"
        placeholder={["Время начала", "Время окончания"]}
        onChange={(times) => setTimeRange(times)}
        minuteStep={30}
        disabledTime={() => ({
          disabledHours: () => [],
          disabledMinutes: (selectedHour, type) => {
            if (type === "end") {
              return [];
            }
            return Array.from({ length: 60 }, (_, i) => i).filter(
              (minute) => minute % 30 !== 0,
            );
          },
        })}
        style={{ width: "100%" }}
      />

      <Button
        onClick={createBooking}
        disabled={
          !name.length ||
          !roomNum ||
          !timeRange ||
          !validateTimeRange(timeRange)
        }
      >
        Сохранить
      </Button>
    </div>
  ) : null;
};
