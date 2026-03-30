import api from "../axiosInstance";

export const getRooms = () => api.get("/rooms/rooms");

export const createRoom = async (data) => {
  const res = await api.post(
    "/rooms/rooms",
    {
      name: data.name,
    },
    {
      headers: {
        "Content-Type": "application/json",
        // "Authorization": `Bearer ${localStorage.getItem("access_token")}`
      },
    },
  );
  return res;
};

export const deleteRoom = async (id) => {
  const res = await api.delete(
    `/rooms/delete?id=${id}`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("access_token")}`,
      },
    },
  );
  
  return res;
};

export const getRoomById = async (id) => {
  const res = await api.get(
    `/rooms/room_by_id?id=${id}`,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("access_token")}`,
      },
    },
  );
  
  return res;
};


export const updateRoomById = async (data) => {
  const res = await api.patch(
    `/rooms/update?id=${data.id}`,
    {
      name: data.name,
    },
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("access_token")}`,
      },
    },
  );

  return res;
};

