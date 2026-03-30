import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import {  SECURED_ROUTES, UNSECURED_ROUTES } from "../../app";
import { getAuth } from "../../api";
import { userStore } from "../../store";
import { getRooms } from "../../api/rooms";
import { roomsStore } from "../../store/roomsStore";

export const AuthProvider = ({ children }) => {
  const location = useLocation();
  const access_token = localStorage.getItem("access_token");
  const setUser = userStore((state) => state.setUserData);
  const setRooms = roomsStore((state) => state.setRooms);
  const navigate = useNavigate();

  useEffect(() => {
    const currentPath = location.pathname;

    if (
      !access_token &&
      (SECURED_ROUTES.includes(currentPath) || currentPath === "/")
    ) {
      navigate("/login", { replace: true });
      return;
    }

    if (
      access_token &&
      (UNSECURED_ROUTES.includes(currentPath) || currentPath === "/")
    ) {
      navigate("/bookings", { replace: true });
      return;
    }
  }, [location, access_token, navigate]);

  useEffect(() => {
    const handleRefreshFailed = () => {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
      navigate("/login", { replace: true });
    };

    window.addEventListener("refreshTokenFailed", handleRefreshFailed);

    return () => {
      window.removeEventListener("refreshTokenFailed", handleRefreshFailed);
    };
  }, [navigate]);

  useEffect(() => {
    const access_token = localStorage.getItem("access_token");
    if (access_token) {
      getAuth()
        .then((res) => {
          setUser(res.data);
          getRooms()
            .then((res) => {
              setRooms(res.data);
            })
            .catch((err) => console.log(err));
        })
        .catch((err) => {
          console.log(err);
        });
    }
  }, [localStorage]);

  return children;
};
