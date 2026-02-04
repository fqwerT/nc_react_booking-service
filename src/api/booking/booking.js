import axios from "axios";
const serverUrl = "http://127.0.0.1:8000";

export const getBookings = () => {
 return axios
    .get(`${serverUrl}/bookings/`, {
      headers: "Content-type:application/json",
      Authorization: `Bearer ${localStorage.getItem("access_token")}`,
    })
    .then((res) => {
      return res;
    })
    .catch((err) => {
      console.log(err);
    });
};


export const createBooking = (body) => {
  return axios
    .post(
      `${serverUrl}/bookings/`,
      { ...body },
      {
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("access_token")}`
        }
      }
    )
    .then((res) => {
      return res;
    })
    .catch((err) => {
      throw err;
    });
};