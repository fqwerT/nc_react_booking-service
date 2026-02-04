import React from "react";
import { Typography, Button, Tooltip } from "antd";
import { LogoutOutlined } from "@ant-design/icons";
import classes from "./userProfile.module.css";

export const UserProfile = ({ name = "", surname = "", onLogout }) => {
  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    }
  };

  return (
    <div className={classes.userProfile}>
      <div className={classes.userInfo}>
        <Typography.Title level={5} className={classes.userName}>
          {name}
        </Typography.Title>
        <Typography.Text className={classes.userSurname}>
          {surname}
        </Typography.Text>
      </div>

      <Tooltip title="Выйти" placement="bottom">
        <Button
          type="text"
          shape="circle"
          icon={<LogoutOutlined style={{ color: "#ff4d4f" }} />}
          onClick={handleLogout}
          className={classes.logoutButtonAlt}
          size="middle"
        />
      </Tooltip>
    </div>
  );
};
