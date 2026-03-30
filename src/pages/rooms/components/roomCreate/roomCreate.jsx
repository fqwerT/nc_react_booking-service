import { Button, Flex, Form, Input } from "antd";
import { createRoom } from "../../../../api/rooms";
import { useAlert } from "../../../../app";
import { useEffect, useState } from "react";

export const RoomCreate = ({ setRefetch }) => {
  const [form] = Form.useForm();
  const [isOpen, setIsOpen] = useState(false);
  const alert = useAlert();
  const onFinish = (values) => {
    const { roomName } = values;

    createRoom({ name: roomName })
      .then(() => {
        alert.success(`Комната ${roomName} успешно создана!`);
        setRefetch((prev) => !prev);
      })
      .catch((err) => {
        console.log(err);
      });
    // form.resetFields();
  };

  const onFinishFailed = (errorInfo) => {
    console.log("Ошибка валидации:", errorInfo);
  };

  useEffect(() => {
    if (!isOpen) {
    }
  }, [isOpen]);

  return isOpen ? (
    <Form
      form={form}
      name="createRoom"
      layout="vertical"
      onFinish={onFinish}
      onFinishFailed={onFinishFailed}
      autoComplete="off"
    >
      <Form.Item
        label="Название комнаты"
        name="roomName"
        rules={[
          { required: true, message: "Пожалуйста, введите название комнаты" },
          { min: 3, message: "Название должно содержать минимум 3 символа" },
          { max: 50, message: "Название не должно превышать 50 символов" },
        ]}
      >
        <Input placeholder="Введите название комнаты" />
      </Form.Item>

      <Flex gap={24}>
        <Button type="primary" htmlType="submit">
          Создать комнату
        </Button>
        <Button
          type="primary"
          htmlType="submit"
          onClick={() => setIsOpen(false)}
        >
          Отмена
        </Button>
      </Flex>
    </Form>
  ) : (
    <Button
      variant="solid"
      color="primary"
      onClick={() => setIsOpen((prev) => !prev)}
    >
      + Добавить комнату
    </Button>
  );
};