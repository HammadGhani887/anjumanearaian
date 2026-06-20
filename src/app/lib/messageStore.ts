export type MessageType = "contact" | "forgot_password";
export type MessageStatus = "unread" | "resolved";

export interface MessageRequest {
  id: string;
  type: MessageType;
  name: string;
  email: string;
  phone?: string;
  message: string;
  status: MessageStatus;
  createdAt: string;
  updatedAt: string;
}

const now = () => new Date().toISOString();

export const defaultMessages: MessageRequest[] = [
  {
    id: "1",
    type: "contact",
    name: "Ahmed Raza",
    email: "ahmed.raza@example.com",
    phone: "03001234567",
    message: "I want to know more about the scholarship process for 2026.",
    status: "unread",
    createdAt: now(),
    updatedAt: now(),
  },
  {
    id: "2",
    type: "forgot_password",
    name: "Usman Ali",
    email: "usman.ali@example.com",
    message: "I forgot my portal password and cannot login.",
    status: "unread",
    createdAt: now(),
    updatedAt: now(),
  }
];

export function getMessages(): MessageRequest[] {
  try {
    const items: MessageRequest[] = JSON.parse(localStorage.getItem("araian_messages_v1") || "null") ?? defaultMessages;
    return items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  } catch {
    return defaultMessages.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }
}

export function saveMessages(items: MessageRequest[]) {
  localStorage.setItem("araian_messages_v1", JSON.stringify(items));
}
