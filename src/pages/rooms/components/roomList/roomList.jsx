import { deleteRoom,updateRoomById } from "../../../../api";
import { Room } from "../room/room";
import classes from "./roomList.module.css";
import { useAlert } from "../../../../app";
export const RoomList = ({ rooms, setRefetch }) => {
  const alert = useAlert();
  return (
    <div className={classes.roomList}>
      {rooms.map((room, idx) => (
        <Room
          name={room.name}
          key={room.id}
          id={room.id}
          idx={idx}
          onDelete={() => {
            deleteRoom(room.id)
              .then(() => {
                setRefetch((prev) => !prev);
                alert.info("Комната удалена!");
              })
              .catch((err) => {
                alert.error("При удалении комнаты произошла ошибка!");
              });
          }}
          onEdit={(data) =>
            updateRoomById({ id: room.id, name: data.name })
              .then(() => {
                setRefetch((prev) => !prev);
                alert.info("Комната обновлена!");
              })
              .catch((err) => {
                alert.error("При обновлении комнаты произошла ошибка!");
              })
          }
        />
      ))}
    </div>
  );
};
