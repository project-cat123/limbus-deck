# 림버스 컴퍼니 덱 매니저

React + Vite + Supabase 기반 덱 매니저

## 빠른 시작

### 1. 패키지 설치
```bash
npm install
```

### 2. Supabase 프로젝트 세팅
1. https://supabase.com 에서 무료 프로젝트 생성
2. SQL Editor에서 `supabase_migration.sql` 전체 내용 실행
3. Authentication → Providers에서 Discord, Google 활성화
   - Discord: https://discord.com/developers/applications 에서 앱 생성
   - Google: https://console.cloud.google.com 에서 OAuth 클라이언트 생성
   - 리디렉션 URI: `https://[your-ref].supabase.co/auth/v1/callback`

### 3. 환경변수 설정
```bash
cp .env.example .env
# .env 파일에 Supabase URL과 anon key 입력
```

### 4. 개발 서버 실행
```bash
npm run dev
```

### 5. 배포 (Vercel)
```bash
# Vercel CLI
npm i -g vercel
vercel

# 환경변수 설정
vercel env add VITE_SUPABASE_URL
vercel env add VITE_SUPABASE_ANON_KEY
```

## 기능
- Discord / Google 소셜 로그인
- 보유 인격 체크 (12명 수감자, 인격별 체크박스)
- 덱 추가/삭제/이름변경
- 덱 드래그앤드롭 순서 변경
- 슬롯별 인격 선택 (보유 인격만 표시)
- 거리 계산 배지 (첫 배치: 5, 거리 5↑ 초록, 5↓ 빨강)
- 다크/라이트 모드 토글
- 계정별 독립 데이터 저장 (Supabase PostgreSQL)
