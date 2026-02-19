import { useEffect, useState } from "react";
import { io } from "socket.io-client";
import { Bell } from "lucide-react";

const socket = io("http://localhost:5000");

function NotificationBell() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    socket.on("notification", (data) => {
      setNotifications(prev => [...prev, data]);
    });
  }, []);

  return (
    <div className="relative">
      <Bell />

      {notifications.length > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-2">
          {notifications.length}
        </span>
      )}
    </div>
  );
}

export default NotificationBell;
