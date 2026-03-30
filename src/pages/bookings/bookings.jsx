import { useState, useMemo, useEffect } from "react";
import { Table, Button, Flex, Input, Select, Space, Typography } from "antd";
import { EditOutlined, SaveOutlined, CloseOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import { useParams } from "react-router";
import { Page } from "../../components";
import { DATE_FORMAT,TIME_FORMAT } from "../../app";
import { getBookingsByUserID,getBookings,getBookingsByRoomID } from "../../api";

const { Option } = Select;

const EditableCell = ({ 
  editing, 
  dataIndex, 
  value, 
  onChange, 
  children,
  statusOptions = [] 
}) => {
  if (!editing) {
    return <div>{children}</div>;
  }

  if (dataIndex === "status") {
    return (
      <Select
        value={value}
        onChange={onChange}
        style={{ width: "100%" }}
      >
        {statusOptions.map(status => (
          <Option key={status} value={status}>{status}</Option>
        ))}
      </Select>
    );
  }

  return (
    <Input 
      value={value} 
      onChange={(e) => onChange(e.target.value)} 
      style={{ width: "100%" }}
    />
  );
};

const columns = [
  {
    title: "Имя",
    dataIndex: "name",
    key: "name",
  },
  {
    title: "Время",
    dataIndex: "time",
    key: "time",
  },
  {
    title: "Статус",
    dataIndex: "status",
    key: "status",
  },
];

export const Bookings = () => {
  const { id } = useParams();
  const {roomId} =  useParams();
  const [bookings, setBookings] = useState([]);
  const [requestType, setRequestType] = useState("user_bookings");
  const [editingKey, setEditingKey] = useState("");
  const [editingData, setEditingData] = useState({});

  const statusOptions = ["active", "cancelled", "completed", "pending"];

  useEffect(() => {
    if (id && !roomId) {
      switch (requestType) {
        case "user_bookings":
          getBookingsByUserID(id)
            .then((res) => setBookings(res.data))
            .catch((err) => console.log(err));
          break;
        case "all_bookings":
          getBookings()
            .then((res) => setBookings(res.data))
            .catch((err) => console.log(err));
          break;
        default:
          break;
      }
    } else {
      if (roomId) {
         getBookingsByRoomID(roomId)
            .then((res) => setBookings(res.data))
            .catch((err) => console.log(err));
      }
    }
  }, [id, requestType,roomId]);

  const adaptedData = useMemo(() => {
    return bookings.map((booking) => ({
      key: booking.id,
      time: `${dayjs(booking.check_out).format(DATE_FORMAT)} ${dayjs(booking.check_out).format(TIME_FORMAT)}`,
      name: booking.guest_name,
      status: booking.status,
    }));
  }, [bookings]);

  // Функция начала редактирования
  const handleEdit = (record) => {
    setEditingKey(record.key);
    setEditingData({
      name: record.name,
      time: record.time,
      status: record.status,
    });
  };


  const handleSave = (key) => {
    const newData = [...bookings];
    const index = newData.findIndex((item) => item.id === key);
    
    if (index > -1) {
      const updatedBooking = {
        ...newData[index],
        guest_name: editingData.name,
        check_out: editingData.time, 
        status: editingData.status,
      };
    }
    
   
    setEditingKey("");
    setEditingData({});
  };


  const handleCancel = () => {
    setEditingKey("");
    setEditingData({});
  };


  const handleFieldChange = (field, value) => {
    setEditingData(prev => ({
      ...prev,
      [field]: value
    }));
  };


  const columns = [
    {
      title: "Имя",
      dataIndex: "name",
      key: "name",
      render: (text, record) => (
        <EditableCell
          editing={record.key === editingKey}
          dataIndex="name"
          value={editingData.name}
          onChange={(value) => handleFieldChange("name", value)}
        >
          {text}
        </EditableCell>
      ),
    },
    {
      title: "Время",
      dataIndex: "time",
      key: "time",
      render: (text, record) => (
        <EditableCell
          editing={record.key === editingKey}
          dataIndex="time"
          value={editingData.time}
          onChange={(value) => handleFieldChange("time", value)}
        >
          {text}
        </EditableCell>
      ),
    },
    {
      title: "Статус",
      dataIndex: "status",
      key: "status",
      render: (text, record) => (
        <EditableCell
          editing={record.key === editingKey}
          dataIndex="status"
          value={editingData.status}
          onChange={(value) => handleFieldChange("status", value)}
          statusOptions={statusOptions}
          style={text === 'confirmed' ? {color:'lightgreen'} : {color:'lightred'}}
        >
          {text}
        </EditableCell>
      ),
    },
    {
      title: "Действия",
      key: "actions",
      render: (_, record) => {
        const isEditing = record.key === editingKey;
        
        return isEditing ? (
          <Space>
            <Button
              type="text"
              icon={<SaveOutlined />}
              onClick={() => handleSave(record.key)}
              style={{ color: "#52c41a" }}
            />
            <Button
              type="text"
              icon={<CloseOutlined />}
              onClick={handleCancel}
              style={{ color: "#ff4d4f" }}
            />
          </Space>
        ) : (
          <Button
            type="text"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          />
        );
      },
    },
  ];

  return (
    <Page>
      <Flex vertical gap={24}>
        <Flex gap={24}>
          {/* <Button
            color="cyan"
            variant="filled"
            onClick={() => setRequestType("user_bookings")}
          >
            Мои бронирования
          </Button>
          <Button
            color="cyan"
            variant="filled"
            onClick={() => setRequestType("all_bookings")}
          >
            Все бронирования
          </Button> */}
          {!roomId && id && (
            <>
              <Button
                color="cyan"
                variant="filled"
                onClick={() => setRequestType("user_bookings")}
              >
                Мои бронирования
              </Button>
              <Button
                color="cyan"
                variant="filled"
                onClick={() => setRequestType("all_bookings")}
              >
                Все бронирования
              </Button>
            </>
          )}
          {roomId && (
            <>
            
            <Typography.Title level={3}>
              Бронирования для комнаты {roomId}
            </Typography.Title>
            </>
          )}
        </Flex>
        <Table dataSource={adaptedData} columns={columns} rowKey="key" />
      </Flex>
    </Page>
  );
};