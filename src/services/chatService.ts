import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  addDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
  type Unsubscribe,
} from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import { COLLECTIONS, toDate } from "@/lib/firebase/firestore";
import type { ChatRoom, ChatMessage } from "@/types/chat";

function mapRoom(id: string, data: Record<string, unknown>): ChatRoom {
  return {
    id,
    mentorId: data.mentorId as string,
    menteeId: data.menteeId as string,
    mentorName: data.mentorName as string,
    menteeName: data.menteeName as string,
    lastMessage: (data.lastMessage as string) ?? "",
    lastMessageAt: toDate(data.lastMessageAt),
    createdAt: toDate(data.createdAt),
  };
}

function mapMessage(id: string, data: Record<string, unknown>): ChatMessage {
  return {
    id,
    roomId: data.roomId as string,
    senderId: data.senderId as string,
    senderName: data.senderName as string,
    text: data.text as string,
    createdAt: toDate(data.createdAt),
  };
}

/**
 * 멘토-멘티 채팅방 조회 또는 생성
 * 동일 쌍이면 기존 방 반환
 */
export async function getOrCreateChatRoom(params: {
  mentorId: string;
  menteeId: string;
  mentorName: string;
  menteeName: string;
}): Promise<string> {
  const q = query(
    collection(db, COLLECTIONS.chatRooms),
    where("mentorId", "==", params.mentorId),
    where("menteeId", "==", params.menteeId),
  );
  const existing = await getDocs(q);
  if (!existing.empty) return existing.docs[0].id;

  const roomRef = doc(collection(db, COLLECTIONS.chatRooms));
  await setDoc(roomRef, {
    mentorId: params.mentorId,
    menteeId: params.menteeId,
    mentorName: params.mentorName,
    menteeName: params.menteeName,
    lastMessage: "",
    lastMessageAt: serverTimestamp(),
    createdAt: serverTimestamp(),
  });
  return roomRef.id;
}

/** 내가 참여한 채팅방 목록 */
export async function getChatRoomsForUser(userId: string): Promise<ChatRoom[]> {
  const asMentee = query(
    collection(db, COLLECTIONS.chatRooms),
    where("menteeId", "==", userId),
    orderBy("lastMessageAt", "desc"),
  );
  const asMentor = query(
    collection(db, COLLECTIONS.chatRooms),
    where("mentorId", "==", userId),
    orderBy("lastMessageAt", "desc"),
  );

  const [menteeSnap, mentorSnap] = await Promise.all([
    getDocs(asMentee),
    getDocs(asMentor),
  ]);

  const rooms = new Map<string, ChatRoom>();
  [...menteeSnap.docs, ...mentorSnap.docs].forEach((d) => {
    rooms.set(d.id, mapRoom(d.id, d.data()));
  });
  return Array.from(rooms.values()).sort(
    (a, b) => b.lastMessageAt.getTime() - a.lastMessageAt.getTime(),
  );
}

/** 채팅방 단건 */
export async function getChatRoom(roomId: string): Promise<ChatRoom | null> {
  const snap = await getDoc(doc(db, COLLECTIONS.chatRooms, roomId));
  if (!snap.exists()) return null;
  return mapRoom(snap.id, snap.data());
}

/** 메시지 전송 */
export async function sendMessage(params: {
  roomId: string;
  senderId: string;
  senderName: string;
  text: string;
}) {
  const { roomId, senderId, senderName, text } = params;
  await addDoc(
    collection(db, COLLECTIONS.chatRooms, roomId, COLLECTIONS.messages),
    {
      roomId,
      senderId,
      senderName,
      text,
      createdAt: serverTimestamp(),
    },
  );
  await setDoc(
    doc(db, COLLECTIONS.chatRooms, roomId),
    {
      lastMessage: text,
      lastMessageAt: serverTimestamp(),
    },
    { merge: true },
  );
}

/** 실시간 메시지 구독 */
export function subscribeMessages(
  roomId: string,
  callback: (messages: ChatMessage[]) => void,
): Unsubscribe {
  const q = query(
    collection(db, COLLECTIONS.chatRooms, roomId, COLLECTIONS.messages),
    orderBy("createdAt", "asc"),
  );
  return onSnapshot(q, (snap) => {
    const messages = snap.docs.map((d) => mapMessage(d.id, d.data()));
    callback(messages);
  });
}
