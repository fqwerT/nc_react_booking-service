import { useEffect, useState } from "react";
import { RoomCreate, RoomList } from "./components";
import { getRooms } from "../../api/rooms";
import classes from "./rooms.module.css";
import { Page } from "../../components";
import { userStore } from "../../store";
export const Rooms = () => {
  const [rooms, setRooms] = useState([]);
  const [refetch, setRefetch] = useState(true);
  const user = userStore((state) => state.user);
  useEffect(() => {
    getRooms()
      .then((res) => {
        if (res.data) {
          setRooms(res.data);
        }
      })
      .catch((err) => console.log(err));
  }, [refetch]);
  return (
    <Page style={{ display: "flex", justifyContent: "center" }}>
      <div className={classes.rooms_container}>
         <RoomCreate setRefetch={setRefetch} />

        <RoomList rooms={rooms} setRefetch={setRefetch} />
      </div>
    </Page>
  );
};
