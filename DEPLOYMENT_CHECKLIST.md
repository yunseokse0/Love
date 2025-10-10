# ✅ Vercel 배포 체크리스트

배포 전에 다음 항목들을 확인하세요:

## 📋 배포 전 체크리스트

### 1. 코드 준비
- [ ] 모든 변경사항이 커밋되었는지 확인
- [ ] `server/.env` 파일이 `.gitignore`에 포함되어 있는지 확인
- [ ] 민감한 정보(비밀번호, API 키)가 코드에 하드코딩되지 않았는지 확인

### 2. 데이터베이스 설정
- [ ] Vercel Postgres 또는 외부 PostgreSQL 데이터베이스 생성
- [ ] 데이터베이스 연결 문자열(`POSTGRES_URL`) 확보
- [ ] 데이터베이스가 외부 연결을 허용하도록 설정

### 3. 환경 변수 준비
다음 환경 변수들을 Vercel에 설정할 준비:
- [ ] `NODE_ENV=production`
- [ ] `POSTGRES_URL=<데이터베이스_연결_문자열>`
- [ ] `JWT_SECRET=<32자_이상_랜덤_문자열>`
- [ ] `PORT=3000` (선택사항)
- [ ] `GOOGLE_TRANSLATE_API_KEY=<구글_API_키>` (선택사항)

#### JWT_SECRET 생성 방법:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 4. GitHub 설정
- [ ] GitHub에 저장소 생성
- [ ] 로컬 코드를 GitHub에 푸시
```bash
git init
git add .
git commit -m "Initial commit for Vercel deployment"
git remote add origin https://github.com/your-username/lovemessenger.git
git push -u origin main
```

### 5. Vercel 배포
- [ ] Vercel 계정 생성 및 로그인
- [ ] GitHub 저장소를 Vercel에 연결
- [ ] 환경 변수 설정
- [ ] 배포 실행

### 6. 배포 후 테스트
- [ ] Health Check: `https://your-project.vercel.app/health`
- [ ] 회원가입 API 테스트
- [ ] 로그인 API 테스트
- [ ] 매칭 API 테스트

### 7. 모바일 앱 연결
- [ ] `src/services/api.js`의 `API_URL`을 Vercel URL로 변경
- [ ] 앱 재시작 및 테스트

## 🚀 빠른 배포 명령어

```bash
# 1. GitHub에 푸시
git add .
git commit -m "Ready for Vercel deployment"
git push

# 2. Vercel CLI로 배포 (선택사항)
vercel
vercel --prod

# 3. 로그 확인
vercel logs
```

## ⚠️ 주의사항

### 작동하지 않는 기능:
- **Socket.IO 실시간 채팅** - Vercel 서버리스 환경에서 제한됨
  - 대안: Pusher, Ably, 또는 폴링 방식 사용
- **로컬 파일 업로드** - Vercel은 읽기 전용 파일 시스템
  - 대안: Vercel Blob, AWS S3, Cloudinary

### 성능 제한:
- 함수 실행 시간: 10초 (무료 플랜)
- 메모리: 1024MB
- 대역폭: 100GB/월 (무료 플랜)

## 📱 프론트엔드 앱 배포

React Native 앱은 Vercel에 직접 배포할 수 없습니다. 다음 방법 사용:

### 모바일 앱 빌드:
```bash
# Android APK
expo build:android

# iOS (Mac 필요)
expo build:ios

# Expo Go로 테스트
npm start
```

### 웹 버전 (있다면):
```bash
expo build:web
# 생성된 web-build 폴더를 Vercel에 배포
```

## 🔧 문제 해결

### 데이터베이스 연결 실패
```
✅ 확인 사항:
- POSTGRES_URL이 정확한지 확인
- 데이터베이스 서버가 외부 연결 허용하는지 확인
- SSL 설정이 올바른지 확인
```

### API 404 에러
```
✅ 확인 사항:
- vercel.json 파일이 프로젝트 루트에 있는지 확인
- API 경로가 /api/로 시작하는지 확인
```

### 함수 타임아웃
```
✅ 해결 방법:
- 데이터베이스 쿼리 최적화
- 인덱스 추가
- 복잡한 로직 간소화
```

## 📊 배포 후 모니터링

Vercel 대시보드에서 확인:
- Analytics: API 사용량 통계
- Logs: 에러 로그 및 디버깅
- Deployments: 배포 히스토리

## 🎉 배포 완료!

모든 체크리스트를 완료했다면 축하합니다! 🎉

다음 단계:
1. 앱에서 API 연결 테스트
2. 실제 사용자로 기능 테스트
3. 실시간 채팅을 위한 Pusher/Ably 통합 고려
4. 이미지 업로드를 위한 Vercel Blob 설정

---

**도움이 필요하신가요?**
- 공식 문서: https://vercel.com/docs
- Vercel Discord: https://vercel.com/discord
- VERCEL_DEPLOYMENT.md 파일 참조

