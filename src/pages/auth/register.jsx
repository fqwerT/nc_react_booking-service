import { Button, Input, Typography } from "antd";
import { useState } from "react";
import classes from "./auth.module.css";
import { register } from "../../api";
import Link from "antd/es/typography/Link";
import { useNavigate } from "react-router";
import { userStore } from "../../store";
import { useAlert } from "../../app";

export const Register = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const setAuth = userStore((state) => state.setUserData);
  const navigate = useNavigate();
  const alert = useAlert()
  const handleRegister = () => {
    register({ email, password, name })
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
        <Typography.Title>Регистрация</Typography.Title>
        <Input
          placeholder="ФИО"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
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
          disabled={!email.length || !password.length || !name.length}
          onClick={handleRegister}
        >
          Создать аккаунт
        </Button>
        <Typography.Text>
          Есть аккаунта?<Link onClick={() => navigate("/login")}> вход</Link>
        </Typography.Text>
      </div>
    </div>
  );
};
