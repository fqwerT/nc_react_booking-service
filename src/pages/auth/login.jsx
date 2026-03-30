import { Button, Input, Typography } from "antd";
import { useState } from "react";
import classes from "./auth.module.css";
import { login, register, getAuth } from "../../api";
import Link from "antd/es/typography/Link";
import { useNavigate } from "react-router";
import { userStore } from "../../store";
import { useAlert } from "../../app";

export const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const setAuth = userStore((state) => state.setUserData);
  const alert = useAlert()
  
  const handleLogin = () => {
    login({ email: "user@mail.ru", password })
      .then((res) => {
        if (res.data.access_token)
          localStorage.setItem("access_token", res.data.access_token);
        localStorage.setItem("refresh_token", res.data.refresh_token);
        setAuth(res.data.user);
        return res;
      })
      .then((res) => {
        if (res.status === 200 && localStorage.getItem("access_token")) {
          navigate("/bookings");
          alert.success("Успешно!", "с возвращением");
        }
      })
      .catch((err) => {
        alert.error("Ошибка!", err.response.data.detail);
      });
  };

  return (
    <div className={classes.formContainer}>
      <div className={classes.authForm}>
        <Typography.Title>Вход в учетную запись</Typography.Title>
        <Input
          placeholder="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input
          placeholder="пароль"
          type={"password"}
          
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button
          type="primary"
          disabled={!email.length || !password.length}
          onClick={handleLogin}
        >
          Войти
        </Button>
        <Typography.Text>
          Нет аккаунта?
          <Link onClick={() => navigate("/register")}> регистраиця</Link>
        </Typography.Text>
      </div>
    </div>
  );
};
