import React, { useState } from "react";
import { Link } from "react-router";
import {
  Flex,
  Typography,
  Button,
  Form,
  Input,
  message,
  Popconfirm,
} from "antd";
import {
  EditOutlined,
  DeleteOutlined,
  SaveOutlined,
  CloseOutlined,
} from "@ant-design/icons";
import classes from "./room.module.css";
import { useAlert } from "../../../../app";

export const Room = ({
  name = "",
  id = "",
  idx = 0,
  onDelete,
  onEdit,
  isLoading = false,
}) => {
  const [isEdit, setIsEdit] = useState(false);
  const [editValue, setEditValue] = useState(name);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const handleEdit = async () => {
    if (!editValue.trim()) {
      message.warning("Название комнаты не может быть пустым");
      return;
    }

    if (editValue === name) {
      setIsEdit(false);
      return;
    }

    try {
      setIsSaving(true);
      await onEdit({ id: id, name: editValue.trim() });
      setIsEdit(false);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancelEdit = () => {
    setEditValue(name);
    setIsEdit(false);
  };

  const handleDelete = async () => {
    try {
      setIsDeleting(true);
      await onDelete(id);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleEdit();
    } else if (e.key === "Escape") {
      handleCancelEdit();
    }
  };

  return (
    <div className={`${classes.room} ${isLoading ? classes.loading : ""}`}>
      <Flex align="center" gap={5}>
        <Typography.Text style={{ fontSize: "12px", color: "grey" }} level={4}>
          {idx + 1}
        </Typography.Text>
        {!isEdit && (
          <Typography.Text style={{ fontSize: "14px" }}>
            <strong>{name}</strong>
          </Typography.Text>
        )}
      </Flex>

      {!isEdit && (
        <Link to={`/bookings_by_room/${id}`}>
          <Typography.Text className={classes.bookingsLink}>
            бронирования на эту комнату
          </Typography.Text>
        </Link>
      )}

      {isEdit && (
        <Form className={classes.editForm}>
          <Form.Item className={classes.editFormItem}>
            <Input
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="введите новое имя комнаты"
              autoFocus
              disabled={isSaving}
              maxLength={50}
              showCount
            />
          </Form.Item>
        </Form>
      )}

      <Flex justify="space-between" style={{ width: "100%" }} gap={8}>
        {!isEdit ? (
          <Button
            onClick={() => setIsEdit(true)}
            icon={<EditOutlined />}
            size="small"
            disabled={isLoading}
          >
            Редактировать
          </Button>
        ) : (
          <>
            <Button
              onClick={handleEdit}
              icon={<SaveOutlined />}
              type="primary"
              size="small"
              loading={isSaving}
            >
              Сохранить
            </Button>
            <Button
              onClick={handleCancelEdit}
              icon={<CloseOutlined />}
              size="small"
              disabled={isSaving}
            >
              Отмена
            </Button>
          </>
        )}

        <Popconfirm
          title="Удаление комнаты"
          description="Вы уверены, что хотите удалить эту комнату?"
          onConfirm={handleDelete}
          okText="Да"
          cancelText="Нет"
          okButtonProps={{ loading: isDeleting }}
          disabled={isEdit}
        >
          <Button
            icon={<DeleteOutlined />}
            danger
            onClick={(e) => e.preventDefault()}
            size="small"
            loading={isDeleting}
            disabled={isEdit || isLoading}
          >
            Удалить
          </Button>
        </Popconfirm>
      </Flex>
    </div>
  );
};