import React from "react";
import { Typography, Button, Tooltip, Flex, Avatar } from "antd";
import { LogoutOutlined } from "@ant-design/icons";
import classes from "./userProfile.module.css";
import { Link, useNavigate } from "react-router";

export const UserProfile = ({
  name = "",
  surname = "",
  role = "",
  id = "",
  onLogout,
  avatar = ""
}) => {
  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    }
  };



  return (
    <div className={classes.userProfile}>
      <div className={classes.userInfo}>
        <Flex vertical gap={4}>
          <Flex align="center">
           <Flex gap={12} justify="center" align="center">
            <Avatar src={`data:image/pNG;base64,${avatar}`} size={64}/>
            
           <Flex vertical>
              <Typography.Title level={5} className={classes.userName}>
              {name}
            </Typography.Title>
             <Flex align="center" gap={6}>
            <Typography.Text className={classes.userSurname}>
              {surname}
            </Typography.Text>
            {role !== "regular" && (
              <Typography.Text className={classes.role}>
                администратор
              </Typography.Text>
            )}
          </Flex>
           </Flex>

           </Flex>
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
          </Flex>
         
        </Flex>
      </div>
    </div>
  );
};
