# Done That MVP 출시 체크리스트

## Firebase 연결 상태

| 항목 | 상태 |
|------|------|
| 프로젝트 ID | `done-that-89e43` |
| `.env.local` | 설정 완료 |
| 앱 연결 확인 | 홈 화면 **Firebase 연결됨** 배지 |

## 출시 전 필수 (Firebase Console)

1. **Authentication** → Google 로그인 **사용 설정**
2. **Firestore** → 데이터베이스 생성 (프로덕션 모드 권장)
3. **Storage** → 버킷 생성
4. **규칙 배포** (터미널):

```bash
npm run firebase:login
npm run firebase:deploy-rules
```

5. **승인 도메인** — Authentication → Settings:
   - `localhost` (개발)
   - Vercel 배포 URL (예: `your-app.vercel.app`)

## 로컬 실행

```bash
npm install
npm run dev
```

## 프로덕션 빌드

```bash
npm run build
npm start
```

## Vercel 배포

1. GitHub에 푸시
2. [vercel.com](https://vercel.com) → Import Project
3. Environment Variables에 `.env.local`과 동일한 `NEXT_PUBLIC_FIREBASE_*` 추가
4. Deploy

## MVP 기능 목록

- [x] Google 로그인
- [x] 멘토 프로필 등록
- [x] 멘토 검색
- [x] 멘토 상세 + 리뷰
- [x] 실시간 채팅
- [x] 프로필 이미지 업로드
- [x] 다크모드
- [x] 반응형 UI
- [x] 결제 확장 구조 (`paymentService`)

## Phase 2 (출시 후)

- Stripe/토스 결제 연동
- 멘토 승인/신고 기능
- 푸시 알림 (FCM)
- 관리자 대시보드
