# 🚀 Vercel 배포 가이드

이 가이드는 LoveMessenger 백엔드 API를 Vercel에 배포하는 방법을 설명합니다.

## 📋 사전 준비

1. **Vercel 계정** - [vercel.com](https://vercel.com) 에서 무료 가입
2. **GitHub 계정** - 코드를 GitHub에 푸시해야 합니다
3. **Vercel CLI** (선택사항) - 로컬에서 테스트용
   ```bash
   npm install -g vercel
   ```

## ⚠️ 중요 제한사항

Vercel 서버리스 환경의 특성상 다음 기능들이 제한됩니다:

### ✅ 작동하는 기능:
- ✅ REST API 엔드포인트 (인증, 매칭, 채팅 메시지 조회)
- ✅ 데이터베이스 (PostgreSQL)
- ✅ 파일 업로드 (제한적 - Vercel Blob 스토리지 필요)

### ❌ 제한되는 기능:
- ❌ **Socket.IO 실시간 통신** - Vercel 서버리스에서 완전히 작동하지 않음
  - **대안**: Pusher, Ably, 또는 Socket.IO용 별도 서버 필요
- ❌ **로컬 파일 저장소** - 읽기 전용 파일 시스템
  - **대안**: Vercel Blob, AWS S3, Cloudinary 등

## 🗄️ 1단계: 데이터베이스 설정

### 옵션 A: Vercel Postgres (권장)

1. Vercel 대시보드에서 프로젝트 생성
2. **Storage** 탭 → **Create Database** → **Postgres** 선택
3. 데이터베이스 이름 지정 후 생성
4. `.env.production` 탭에서 환경 변수 자동 추가됨:
   - `POSTGRES_URL`
   - `POSTGRES_PRISMA_URL`
   - `POSTGRES_URL_NON_POOLING`

### 옵션 B: Supabase (무료 PostgreSQL)

1. [supabase.com](https://supabase.com) 에서 프로젝트 생성
2. Settings → Database에서 연결 문자열 복사
3. Vercel 환경 변수에 추가:
   ```
   POSTGRES_URL=postgresql://postgres:[비밀번호]@[호스트]:5432/postgres
   ```

### 옵션 C: PlanetScale (무료 MySQL)

1. [planetscale.com](https://planetscale.com) 에서 데이터베이스 생성
2. 연결 문자열 복사 후 Vercel 환경 변수 설정

## 🔧 2단계: 환경 변수 설정

Vercel 프로젝트 설정에서 다음 환경 변수를 추가하세요:

### 필수 환경 변수:
```env
NODE_ENV=production
POSTGRES_URL=your_postgres_connection_string_here
JWT_SECRET=your_very_secure_random_secret_key_minimum_32_characters
PORT=3000
```

### 선택 환경 변수:
```env
GOOGLE_TRANSLATE_API_KEY=your_google_translate_api_key_optional
```

**JWT_SECRET 생성 방법:**
```bash
# 터미널에서 실행
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## 📤 3단계: GitHub에 코드 푸시

```bash
# Git 초기화 (아직 안 했다면)
git init

# .gitignore 확인 (민감한 파일 제외)
# node_modules, .env, database.sqlite 등

# 커밋 및 푸시
git add .
git commit -m "LoveMessenger backend for Vercel deployment"
git remote add origin https://github.com/your-username/lovemessenger.git
git push -u origin main
```

## 🚀 4단계: Vercel에 배포

### 방법 A: Vercel 대시보드 (추천)

1. [vercel.com/new](https://vercel.com/new) 접속
2. GitHub 저장소 선택
3. **Root Directory**: 프로젝트 루트 선택
4. **Framework Preset**: Other 선택
5. **Environment Variables**: 2단계에서 준비한 환경 변수 입력
6. **Deploy** 클릭!

### 방법 B: Vercel CLI

```bash
# 프로젝트 루트에서 실행
vercel

# 환경 변수 추가
vercel env add POSTGRES_URL
vercel env add JWT_SECRET
vercel env add NODE_ENV

# 프로덕션 배포
vercel --prod
```

## ✅ 5단계: 배포 확인

배포가 완료되면 Vercel이 URL을 제공합니다 (예: `https://your-project.vercel.app`)

### API 테스트:
```bash
# Health check
curl https://your-project.vercel.app/health

# 회원가입 테스트
curl -X POST https://your-project.vercel.app/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "테스트",
    "email": "test@example.com",
    "password": "test1234",
    "bio": "안녕하세요",
    "interests": "영화, 음악",
    "age": 25
  }'
```

## 📱 6단계: 모바일 앱에서 API URL 변경

`src/services/api.js` 파일 수정:

```javascript
// 기존
const API_URL = 'http://localhost:3000/api';

// 변경
const API_URL = 'https://your-project.vercel.app/api'; // Vercel URL로 변경
```

그리고 앱을 다시 빌드/실행하세요:
```bash
npm start
```

## 🔄 업데이트 배포

코드를 수정한 후:
```bash
git add .
git commit -m "업데이트 내용"
git push
```

Vercel이 자동으로 새 버전을 배포합니다!

## 🐛 문제 해결

### 데이터베이스 연결 오류
```
Error: Unable to connect to database
```
**해결책:**
- Vercel 환경 변수에 `POSTGRES_URL`이 올바르게 설정되었는지 확인
- 데이터베이스가 외부 연결을 허용하는지 확인
- SSL 설정 확인 (대부분 PostgreSQL은 SSL 필요)

### 환경 변수가 적용되지 않음
```
Error: JWT_SECRET is not defined
```
**해결책:**
1. Vercel 대시보드 → Settings → Environment Variables 확인
2. 환경 변수 추가 후 **반드시 재배포** 필요
3. `vercel --prod` 명령으로 다시 배포

### 404 Not Found
**해결책:**
- `vercel.json` 파일이 프로젝트 루트에 있는지 확인
- API 경로가 `/api/`로 시작하는지 확인

### Function Timeout
```
Error: Function execution timeout
```
**해결책:**
- Vercel 무료 플랜은 함수 실행 시간 10초 제한
- 데이터베이스 쿼리 최적화
- 복잡한 로직 분리

## 💡 실시간 채팅 대안 (Socket.IO 대체)

Vercel 서버리스 환경에서 Socket.IO가 제한되므로 다음 대안을 고려하세요:

### 옵션 1: Pusher (추천)
```bash
npm install pusher pusher-js
```
- 무료 플랜: 100 동시 연결, 200k 메시지/일
- 설정이 간단함
- React Native 잘 지원

### 옵션 2: Ably
- 무료 플랜: 6M 메시지/월
- 강력한 실시간 기능

### 옵션 3: Polling (임시 대안)
클라이언트에서 주기적으로 API를 호출하여 새 메시지 확인 (실시간은 아니지만 작동함)

## 📊 데이터베이스 마이그레이션

로컬 개발 데이터를 Vercel Postgres로 옮기기:

```bash
# 1. 로컬 SQLite 데이터 덤프
sqlite3 server/database.sqlite .dump > data.sql

# 2. PostgreSQL 형식으로 변환 (수동 작업 필요)

# 3. Vercel Postgres에 연결
psql $POSTGRES_URL

# 4. 데이터 임포트
\i data.sql
```

## 🌐 커스텀 도메인 설정 (선택)

1. Vercel 프로젝트 → Settings → Domains
2. 도메인 추가 (예: `api.lovemessenger.com`)
3. DNS 설정 업데이트
4. 앱에서 API URL을 커스텀 도메인으로 변경

## 📈 모니터링

Vercel 대시보드에서 확인 가능:
- **Analytics**: API 호출 통계
- **Logs**: 서버 로그 및 에러
- **Speed Insights**: 성능 분석

## 💰 요금 정보

### Vercel 무료 플랜:
- ✅ 100GB 대역폭/월
- ✅ 무제한 API 요청
- ✅ 자동 HTTPS
- ⚠️ 함수 실행 시간 10초 제한

### Vercel Postgres:
- ✅ 무료 플랜: 256MB 저장소, 60시간 컴퓨팅/월
- 더 많은 사용량이 필요하면 유료 플랜 고려

---

## ✨ 다음 단계

배포 완료 후:
1. ✅ API가 정상 작동하는지 테스트
2. ✅ 모바일 앱에서 Vercel API에 연결
3. ✅ 실시간 채팅 기능을 위한 Pusher 또는 Ably 통합 고려
4. ✅ 이미지 업로드를 위한 Vercel Blob 또는 Cloudinary 설정

---

**문제가 있으신가요?**
- Vercel 로그 확인: `vercel logs`
- 공식 문서: https://vercel.com/docs
- Discord/포럼에서 커뮤니티 지원 받기

배포 성공하시길 바랍니다! 💕

