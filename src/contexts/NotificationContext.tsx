import React, { createContext, useContext, useState, useEffect } from "react";
import { useToast } from "@/components/ui/use-toast";

interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  timestamp: Date;
  read: boolean;
  actionUrl?: string;
}

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (notification: Omit<Notification, "id" | "timestamp" | "read">) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearNotification: (id: string) => void;
  clearAll: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider = ({ children }: { children: React.ReactNode }) => {
  const { toast } = useToast();
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      title: "Yeni Doküman Onayı",
      message: "2024 4. Çeyrek Mali Raporu onayınızı bekliyor",
      type: "info",
      timestamp: new Date(Date.now() - 1000 * 60 * 30),
      read: false,
      actionUrl: "/approvals",
    },
    {
      id: "2",
      title: "Doküman Onaylandı",
      message: "Bilgi Güvenliği Politikası onaylandı",
      type: "success",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
      read: false,
    },
    {
      id: "3",
      title: "Son Tarih Yaklaşıyor",
      message: "ISO 27001 Sertifikasyonu 3 gün içinde sona eriyor",
      type: "warning",
      timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
      read: false,
      actionUrl: "/compliance",
    },
  ]);

  const unreadCount = notifications.filter(n => !n.read).length;

  // Simüle edilmiş gerçek zamanlı bildirimler (WebSocket yerine)
  useEffect(() => {
    const interval = setInterval(() => {
      // Her 2 dakikada bir rastgele bildirim
      if (Math.random() > 0.7) {
        const randomNotifications = [
          { title: "Yeni Doküman", message: "Yeni bir doküman yüklendi", type: "info" as const },
          { title: "Onay Tamamlandı", message: "Bir doküman onaylandı", type: "success" as const },
          { title: "Dikkat", message: "Bir dokümanın son tarihi yaklaşıyor", type: "warning" as const },
        ];
        const random = randomNotifications[Math.floor(Math.random() * randomNotifications.length)];
        addNotification(random);
      }
    }, 120000); // 2 dakika

    return () => clearInterval(interval);
  }, []);

  const addNotification = (notification: Omit<Notification, "id" | "timestamp" | "read">) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date(),
      read: false,
    };
    
    setNotifications(prev => [newNotification, ...prev]);
    
    // Toast bildirimi göster
    toast({
      title: notification.title,
      description: notification.message,
    });
  };

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const clearNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        addNotification,
        markAsRead,
        markAllAsRead,
        clearNotification,
        clearAll,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error("useNotifications must be used within NotificationProvider");
  }
  return context;
};

// Backward compatibility alias
export const useNotification = useNotifications;