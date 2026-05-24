import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import type { User } from "firebase/auth";
import { db } from "@/lib/firebase/config";
import { COLLECTIONS, toDate } from "@/lib/firebase/firestore";
import type { AppUser } from "@/types/user";

/**
 * Google 로그인 후 Firestore에 사용자 문서 생성/갱신
 */
export async function upsertUserFromAuth(firebaseUser: User): Promise<AppUser> {
  const ref = doc(db, COLLECTIONS.users, firebaseUser.uid);
  const snap = await getDoc(ref);

  if (!snap.exists()) {
    const newUser: Omit<AppUser, "createdAt" | "updatedAt"> & {
      createdAt: ReturnType<typeof serverTimestamp>;
      updatedAt: ReturnType<typeof serverTimestamp>;
    } = {
      uid: firebaseUser.uid,
      email: firebaseUser.email ?? "",
      displayName: firebaseUser.displayName ?? "사용자",
      photoURL: firebaseUser.photoURL,
      role: "mentee",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(ref, newUser);
  } else {
    await updateDoc(ref, {
      displayName: firebaseUser.displayName ?? "사용자",
      photoURL: firebaseUser.photoURL,
      updatedAt: serverTimestamp(),
    });
  }

  const updated = await getDoc(ref);
  const data = updated.data()!;
  return {
    uid: data.uid,
    email: data.email,
    displayName: data.displayName,
    photoURL: data.photoURL ?? null,
    role: data.role,
    mentorId: data.mentorId,
    createdAt: toDate(data.createdAt),
    updatedAt: toDate(data.updatedAt),
  };
}

/** UID로 사용자 조회 */
export async function getUserById(uid: string): Promise<AppUser | null> {
  const snap = await getDoc(doc(db, COLLECTIONS.users, uid));
  if (!snap.exists()) return null;
  const data = snap.data();
  return {
    uid: data.uid,
    email: data.email,
    displayName: data.displayName,
    photoURL: data.photoURL ?? null,
    role: data.role,
    mentorId: data.mentorId,
    createdAt: toDate(data.createdAt),
    updatedAt: toDate(data.updatedAt),
  };
}

/** 프로필 사진 URL 업데이트 */
export async function updateUserPhoto(uid: string, photoURL: string) {
  await updateDoc(doc(db, COLLECTIONS.users, uid), {
    photoURL,
    updatedAt: serverTimestamp(),
  });
}
