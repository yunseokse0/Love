# 🚀 지금 바로 Vercel에서 보기!

## ⚡ 3분 안에 배포하고 화면 확인하기

---

## 📝 1단계: GitHub에 업로드 (1분)

터미널을 열고 다음 명령어를 실행하세요:

```bash
# Git 초기화 (처음이라면)
git init

# 모든 파일 추가
git add .

# 커밋
git commit -m "LoveMessenger 첫 배포"

# GitHub에 저장소 만들고 연결
# 1. https://github.com/new 에서 저장소 생성
# 2. 저장소 이름: lovemessenger
# 3. Public 선택
# 4. Create repository 클릭
# 5. 아래 명령어 실행 (YOUR-USERNAME을 본인 아이디로 변경)

git remote add origin https://github.com/YOUR-USERNAME/lovemessenger.git
git branch -M main
git push -u origin main
```

---

## 🌐 2단계: Vercel 배포 (2분)

### A. Vercel 계정 만들기
1. https://vercel.com 접속
2. "Sign Up" 클릭
3. "Continue with GitHub" 선택
4. GitHub 계정으로 로그인

### B. 프로젝트 배포
1. Vercel 대시보드에서 **"Add New"** → **"Project"** 클릭
2. GitHub 저장소 목록에서 **"lovemessenger"** 찾기
3. **"Import"** 클릭

### C. 환경 변수 설정 ⚠️ 중요!

**Environment Variables** 섹션에서 다음을 추가:

#### 필수 환경 변수:

**1. NODE_ENV**
```
Name: NODE_ENV
Value: production
```

**2. JWT_SECRET** (보안 키)
```
Name: JWT_SECRET
Value: [아래 명령어로 생성]
```

터미널에서 실행:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```
나온 문자열을 복사해서 붙여넣기

### D. 데이터베이스 추가

같은 설정 화면에서:
1. 상단 탭에서 **"Storage"** 클릭
2. **"Create Database"** 클릭
3. **"Postgres"** 선택
4. Database Name: `lovemessenger-db`
5. **"Create"** 클릭
6. 환경 변수가 자동으로 추가됨 ✅

### E. 배포 시작!

1. **"Deploy"** 버튼 클릭
2. 2-3분 기다리기 ☕
3. 완료! 🎉

---

## ✨ 3단계: 앱 확인하기!

배포가 완료되면 Vercel이 URL을 제공합니다:

```
https://lovemessenger-xxxx.vercel.app
```

### 이 URL을 열면:
- ✅ **바로 앱 화면이 보입니다!** 💕
- ✅ 웹 브라우저에서 실행됩니다
- ✅ 모바일 반응형 지원
- ✅ 모든 기능 테스트 가능

### 테스트 해보기:
1. "회원가입" 클릭
2. 정보 입력 후 가입
3. 홈 화면 확인
4. 매칭, 채팅, 기념일 등 모든 기능 사용 가능!

---

## 📱 모바일에서도 보기

스마트폰 브라우저에서 같은 URL을 열면:
- 모바일 최적화된 화면으로 표시됩니다
- 홈 화면에 추가도 가능합니다 (PWA처럼)

---

## 🔄 코드 수정 후 재배포

코드를 수정하고 싶으면:

```bash
# 코드 수정 후
git add .
git commit -m "수정 완료"
git push
```

**Vercel이 자동으로 재배포합니다!** (1-2분 소요)

---

## 💡 유용한 팁

### 배포 상태 확인
- Vercel 대시보드 → Deployments
- 실시간 빌드 로그 확인 가능

### 환경 변수 추가/수정
- Settings → Environment Variables
- 수정 후 "Redeploy" 버튼 클릭

### 커스텀 도메인 연결
- Settings → Domains
- 원하는 도메인 추가 (예: lovemessenger.com)

---

## ⚠️ 알아두면 좋은 것

### ✅ 작동하는 기능:
- 회원가입/로그인
- 프로필 관리
- 매칭 (카드 스와이프)
- 채팅 메시지 전송/조회
- 기념일 다이어리
- 위시리스트
- 다국어 전환

### ⚠️ 제한되는 기능:
- **실시간 채팅 알림** (Socket.IO가 Vercel 서버리스에서 제한됨)
  - 메시지는 정상 전송되지만 실시간 업데이트 안 됨
  - 채팅방 새로고침하면 새 메시지 보임
- **이미지 업로드** (추가 설정 필요 - Vercel Blob 사용)

---

## 🎉 완료!

이제 Vercel URL을 공유하고 친구들에게 보여줄 수 있습니다!

**예시 URL:**
```
https://lovemessenger.vercel.app
```

---

## 📚 더 자세한 정보

- 빠른 배포 가이드: `QUICK_VERCEL_DEPLOY.md`
- 상세 배포 문서: `VERCEL_DEPLOYMENT.md`
- 배포 체크리스트: `DEPLOYMENT_CHECKLIST.md`

---

## 🆘 문제 발생 시

### 빌드 실패
1. Vercel 대시보드 → Deployments → 실패한 배포 클릭
2. "Building" 탭에서 에러 로그 확인
3. 환경 변수가 제대로 설정되었는지 확인

### 데이터베이스 연결 실패
1. Storage 탭에서 Postgres 데이터베이스가 생성되었는지 확인
2. Environment Variables에 POSTGRES_URL이 있는지 확인
3. Redeploy 버튼 클릭

### 404 에러
- vercel.json 파일이 프로젝트 루트에 있는지 확인
- 재배포 시도

---

**배포 성공을 기원합니다!** 💕✨

질문이 있으면 언제든 문의하세요!

