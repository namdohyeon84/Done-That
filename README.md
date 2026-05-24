# Done That — 멘토·멘티 매칭 플랫폼

Next.js 15 (App Router) + Firebase + TypeScript + Tailwind CSS v4

## 폴더 구조

```
mentor-match/
├── src/
│   ├── app/                    # App Router 페이지
│   │   ├── layout.tsx          # 전역 레이아웃
│   │   ├── page.tsx            # 랜딩
│   │   ├── login/
│   │   ├── mentors/            # 검색 + [id] 상세
│   │   ├── mentor/create/      # 멘토 등록
│   │   ├── chats/              # 채팅 목록
│   │   ├── chat/[roomId]/      # 실시간 채팅
│   │   └── profile/            # 프로필·이미지 업로드
│   ├── components/
│   │   ├── ui/                 # Button, Input, Card...
│   │   ├── layout/             # Header, MobileNav
│   │   ├── auth/               # Google 로그인
│   │   ├── mentors/            # 카드, 검색, 폼, 리뷰
│   │   ├── chat/               # 채팅 UI
│   │   └── providers/          # Auth, Theme
│   ├── lib/firebase/           # Firebase 초기화
│   ├── services/               # Firestore 비즈니스 로직
│   └── types/                  # TypeScript 타입
├── firestore.rules
├── firestore.indexes.json
└── storage.rules
```

## 개발 순서 (권장)

1. **Firebase 프로젝트 생성** — Auth(Google), Firestore, Storage 활성화
2. **환경 변수** — `.env.local.example` → `.env.local` 복사 후 값 입력
3. **보안 규칙 배포** — `firestore.rules`, `storage.rules`, `firestore.indexes.json`
4. **의존성 설치** — `npm install`
5. **로컬 실행** — `npm run dev`
6. **기능 테스트** — 로그인 → 멘토 등록 → 검색 → 채팅 → 리뷰

## 시작하기

```bash
cd C:\Users\namdo\Projects\mentor-match
npm install
cp .env.local.example .env.local
# .env.local 에 Firebase 설정 입력
npm run dev
```

브라우저: http://localhost:3000

## Firebase 설정 체크리스트

- [ ] Authentication → Google 로그인 활성화
- [ ] Firestore 데이터베이스 생성
- [ ] Storage 버킷 생성
- [ ] `firestore.indexes.json` 인덱스 배포 (콘솔 링크 또는 Firebase CLI)
- [ ] 승인된 도메인에 `localhost` 추가

## 추후 결제 연동

- `src/types/payment.ts` — 결제 타입
- `src/services/paymentService.ts` — PG 연동 스텁
- 멘토 `hourlyRate` 필드 — 결제 금액 기준으로 사용

## 기술 스택

| 영역 | 기술 |
|------|------|
| 프레임워크 | Next.js 15 App Router |
| 스타일 | Tailwind CSS v4 |
| 인증 | Firebase Auth (Google) |
| DB | Cloud Firestore |
| 파일 | Firebase Storage |
| 다크모드 | next-themes |
