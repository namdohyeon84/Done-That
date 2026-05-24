/**
 * 채팅 관련 타입
 * Firestore `chatRooms`, `chatRooms/{id}/messages` 구조
 */
export interface ChatRoom {
  id: string;
  mentorId: string;
  menteeId: string;
  mentorName: string;
  menteeName: string;
  lastMessage: string;
  lastMessageAt: Date;
  createdAt: Date;
}

export interface ChatMessage {
  id: string;
  roomId: string;
  senderId: string;
  senderName: string;
  text: string;
  createdAt: Date;
}
