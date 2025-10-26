# 🚀 Vercel 배포 설정 가이드

이 문서는 LoveMessenger를 Vercel에 배포하는 방법을 안내합니다.

## 📋 사전 준비

1. **Vercel 계정 생성**: https://vercel.com
2. **GitHub 계정**: 코드가 GitHub에 있어야 합니다
3. **데이터베이스**: Vercel Postgres 또는 Supabase (무료)

## 🔧 1단계: 데이터베이스 설정

### 옵션 A: Vercel Postgres (가장 쉽고 무료)

1. Vercel 대시보드 → 프로젝트 → **Storage** 탭
2. **Create Database** 클릭 → **Postgres** 선택
3. 데이터베이스 생성 후 자동으로 연결됩니다

### 옵션 B: Supabase (무료 PostgreSQL)

1. https://supabase.com 접속
2. 새 프로젝트 생성
3. Settings → Database → Connection String 복사
4. Vercel 환경 변수에 추가:
   ```
   POSTGRES_URL=postgresql://postgres:[비밀번호]@[호스트]:5432/postgres
   ```

## 🔑 2단계: 환경 변수 설정

Vercel 대시보드 → 프로젝트 → Settings → Environment Variables에 다음 추가:

### 필수 환경 변수

```env
POSTGRES_URL=your_database_connection_string
JWT_SECRET=your_secret_key_here
NODE_ENV=production
```

### JWT_SECRET 생성 방법

터미널에서 실행:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

출력된 문자열을 `JWT_SECRET` 값으로 사용하세요.

### 선택 환경 변수

```env
GOOGLE_TRANSLATE_API_KEY=your_google_api_key
```

## 📤 3단계: GitHub에 푸시

코드가 GitHub에 없다면:

```bash
# Git 초기화
git init

# 파일 추가
git add .

# 커밋
git commit -m "Ready for Vercel deployment"

# GitHub 저장소에 푸시
git remote add origin https://github.com/your-username/Love.git
git push -u origin main
```

## 🚀 4단계: Vercel에 배포

### 방법 A: Vercel 웹사이트 (추천)

1. https://vercel.com/new 접속
2. **Import Git Repository** 클릭
3. GitHub 저장소 선택
4. **Root Directory**: 루트 디렉토리 선택
5. **Framework Preset**: Other 선택
6. **Environment Variables**: 2단계에서 준비한 환경 변수 입력
7. **Deploy** 클릭!

### 방법 B: Vercel CLI

```bash
# Vercel CLI 설치
npm install -g vercel

# 로그인
vercel login

# 배포
vercel

# 프로덕션 배포
vercel --prod
```

## ✅ 5단계: 배포 확인

배포가 완료되면 Vercel이 URL을 제공합니다:
- 예: `https://love-plum-ten.vercel.app`

### Health Check 테스트

브라우저에서 접속:
```
https://your-project.vercel.app/health
```

또는 curl:
```bash
curl https://your-project.vercel.app/health
```

## 📱 6단계: 모바일 앱 연결

`src/services/api.js` 파일 수정:

```javascript
// 기존 (로컬 개발)
// const API_URL = 'http://localhost:3000/api';

// 변경 (Vercel 배포)
const API_URL = 'https://your-project.vercel.app/api';

// 또는 동적으로 환경에 따라
const API_URL = __DEV__ 
  ? 'http://localhost:3000/api' 
  : 'https://your-project.vercel.app/api';
```

## 🔄 자동 배포 설정

GitHub에 코드를 푸시하면 자동으로 배포됩니다:

```bash
git add .
git commit -m "업데이트"
git push
```

Vercel이 자동으로 새 버전을 배포합니다!

## 🐛 문제 해결

### 데이터베이스 연결 오류

**에러**: `Unable to connect to database`

**해결책**:
1. `POSTGRES_URL` 환경 변수가 올바른지 확인
2. 데이터베이스 서버가 외부 연결을 허용하는지 확인
3. SSL 설정 확인 (PostgreSQL은 SSL 필요)

### JWT_SECRET 누락

**에러**: `JWT_SECRET is not defined`

**해결책**:
1. Vercel 대시보드 → Settings → Environment Variables 확인
2. 환경 변수 추가 후 **재배포** 필요

### API 404 에러

**해결책**:
1. `vercel.json` 파일이 프로젝트 루트에 있는지 확인
2. API 경로가 `/api/`로 시작하는지 확인

## ⚠️ 중요 제한사항

### Socket.IO 제한

Vercel 서버리스 환경에서는 Socket.IO가 완전히 작동하지 않습니다.

**대안**:
1. **Pusher** (추천)
2. **Ably**
3. **Polling 방식** (실시간이 아니지만 작동함)

### 파일 업로드 제한

Vercel은 읽기 전용 파일 시스템입니다.

**대안**:
1. **Vercel Blob**
2. **AWS S3**
3. **Cloudinary**

## 📊 모니터링

Vercel 대시보드에서 확인 가능:
- **Analytics**: API 사용량 통계
- **Logs**: 서버 로그 및 에러
- **Deployments**: 배포 히스토리

## 💰 무료 플랜 제한

### Vercel 무료 플랜:
- ✅ 100GB 대역폭/월
- ✅ 무제한 API 요청
- ✅ 자동 HTTPS
- ⚠️ 함수 실행 시간: 10초 제한

### PostgreSQL 무료:
- Vercel Postgres: 256MB 저장소
- Supabase: 500MB 저장소

## 🎉 배포 완료!

축하합니다! 이제 앱을 사용할 수 있습니다.

다음 단계:
1. ✅ API 테스트
2. ✅ 모바일 앱에서 Vercel API 연결
3. ✅ 실시간 채팅을 위한 Pusher 통합 고려
4. ✅ 이미지 업로드를 위한 Vercel Blob 설정

---

**문제가 있으신가요?**
- Vercel 로그: `vercel logs`
- 공식 문서: https://vercel.com/docs
- Discord: https://vercel.com/discord

**Made with 💕 Love**

