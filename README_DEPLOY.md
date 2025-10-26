# 🚀 LoveMessenger Vercel 배포 완료!

이 프로젝트는 Vercel에서 바로 배포할 수 있도록 설정되었습니다.

## ✨ 주요 변경사항

### 1. Vercel 배포 설정
- ✅ `vercel.json` - Vercel 서버리스 설정
- ✅ `index.js` - 진입점 수정 (server 폴더 연결)
- ✅ `server/index.js` - Vercel 환경 감지 로직 추가

### 2. 데이터베이스 설정
- ✅ PostgreSQL 지원 (Vercel, Supabase)
- ✅ SQLite 로컬 개발 지원

### 3. Socket.IO 처리
- ✅ Vercel 환경에서는 Socket.IO 비활성화 (서버리스 제한)
- ✅ REST API는 정상 작동

## 🚀 빠른 배포 (3단계)

### 1단계: GitHub에 푸시

```bash
git add .
git commit -m "Vercel 배포 설정 완료"
git push origin main
```

### 2단계: Vercel에서 배포

1. https://vercel.com/new 접속
2. **yunseokse0/Love** 저장소 선택
3. **Deploy** 클릭

### 3단계: 환경 변수 설정

배포 후 Vercel 대시보드에서:

**Settings** → **Environment Variables** → 다음 추가:

#### JWT_SECRET 생성
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

#### 환경 변수 추가
```env
POSTGRES_URL=your_postgres_url_here
JWT_SECRET=생성된_시크릿_키
NODE_ENV=production
```

### 4단계: 재배포

환경 변수 추가 후:
- **Deployments** 탭 → **⋮** → **Redeploy**

## ✅ 배포 확인

배포 완료 후 브라우저에서 접속:

```
https://your-project.vercel.app/health
```

또는

```
https://your-project.vercel.app
```

예쁜 홈페이지가 나타나면 성공! 💕

## 📱 모바일 앱 연결

### API URL 변경

`src/services/api.js` 파일 수정:

```javascript
// 로컬 개발
const API_URL = __DEV__ 
  ? 'http://localhost:3000/api'
  : 'https://your-project.vercel.app/api';

// 또는 Vercel만 사용
const API_URL = 'https://your-project.vercel.app/api';
```

### 앱 재시작

```bash
npm start
```

## 📊 API 엔드포인트

배포 후 사용 가능한 API:

- `GET /health` - 서버 상태 확인
- `POST /api/auth/register` - 회원가입
- `POST /api/auth/login` - 로그인
- `GET /api/matching/potential` - 매칭 가능한 사용자
- `POST /api/matching/like/:userId` - 좋아요
- `GET /api/chat` - 채팅 목록
- `GET /api/anniversary` - 기념일 목록
- `GET /api/wishlist` - 위시리스트

## 🗄️ 데이터베이스 옵션

### 옵션 1: Vercel Postgres (가장 쉬움)

1. Vercel 대시보드 → **Storage**
2. **Create Database** → **Postgres** 선택
3. 자동으로 환경 변수 추가됨

### 옵션 2: Supabase (무료)

1. https://supabase.com → 새 프로젝트
2. Connection String 복사
3. Vercel 환경 변수에 추가

### 옵션 3: PlanetScale (MySQL)

1. https://planetscale.com → 데이터베이스 생성
2. Connection String 복사
3. Vercel 환경 변수에 추가

## ⚠️ 중요 제한사항

### Socket.IO
Vercel 서버리스 환경에서는 Socket.IO가 작동하지 않습니다.

**대안**:
- Pusher (추천)
- Ably
- 폴링 방식

### 파일 업로드
로컬 파일 저장이 불가능합니다.

**대안**:
- Vercel Blob
- Cloudinary
- AWS S3

## 🔧 개발 모드

### 로컬 서버 실행

```bash
cd server
npm install
npm start
```

### 프론트엔드 실행

```bash
npm install
npm start
```

## 📚 더 자세한 정보

- `VERCEL_SETUP.md` - 상세한 배포 가이드
- `VERCEL_DEPLOYMENT.md` - 원본 배포 문서
- `DEPLOYMENT_CHECKLIST.md` - 체크리스트

## 🎉 완료!

축하합니다! 이제 Vercel에서 바로 배포할 수 있습니다.

**다음 단계**:
1. GitHub에 푸시
2. Vercel에서 배포
3. 데이터베이스 설정
4. 환경 변수 추가
5. 모바일 앱에서 API URL 변경

---

**Made with 💕 Love**

