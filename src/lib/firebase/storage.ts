import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "./config";

/**
 * 프로필 이미지를 Firebase Storage에 업로드
 * @param userId - 사용자 UID (경로 구분용)
 * @param file - 업로드할 이미지 파일
 * @returns 공개 다운로드 URL
 */
export async function uploadProfileImage(
  userId: string,
  file: File,
): Promise<string> {
  const ext = file.name.split(".").pop() ?? "jpg";
  const path = `profiles/${userId}/${Date.now()}.${ext}`;
  const storageRef = ref(storage, path);

  await uploadBytes(storageRef, file, {
    contentType: file.type,
  });

  return getDownloadURL(storageRef);
}
