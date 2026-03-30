import api from "../axiosInstance";

export const getAuth = () => api.get("/auth/me");

export const login = async (data) => {
  const res = await api.post("/auth/login", {
    email: data.email,
    password: data.password,
  });

  if (res.data.access_token) {
    localStorage.setItem("access_token", res.data.access_token);
  }
  return res;
};

export const register = async (data) => {
  const res = await api.post("/auth/register", {
    email: data.email,
    full_name: data.name,
    password: data.password,

  });

  if (res.data.access_token) {
    localStorage.setItem("access_token", res.data.access_token);
  }
  return res;
};

export const refresh = (refreshToken) =>
  api.post(
    "/auth/refresh",
    { refresh_token: refreshToken },
    {
      headers: {
        "Content-Type": "application/json",
      },
    },
  );
