# ⚡ 초간단 Vercel 배포 (화면 바로 보기)

## 🎯 목표: 3분 안에 Vercel에서 앱 화면 보기!

---

## 📋 사전 준비 (1분)

### 1. GitHub에 코드 업로드

```bash
# Git 초기화 (아직 안 했다면)
git init

# 모든 파일 추가
git add .

# 커밋
git commit -m "LoveMessenger - Vercel 배포"

# GitHub 저장소 생성 후 연결
git remote add origin https://github.com/당신의아이디/lovemessenger.git
git branch -M main
git push -u origin main
```

---

## 🚀 Vercel 배포 (2분)

### 방법 1: Vercel 대시보드 (가장 쉬움)

1. **Vercel 계정 만들기**
   - https://vercel.com 접속
   - GitHub 계정으로 로그인

2. **프로젝트 생성**
   - "Add New" → "Project" 클릭
   - GitHub 저장소 "lovemessenger" 선택
   - "Import" 클릭

3. **환경 변수 설정** (중요!)
   
   Environment Variables 섹션에서 다음 추가:
   
   ```
   이름: NODE_ENV
   값: production
   
   이름: JWT_SECRET
   값: [아래 명령으로 생성한 값]
   ```
   
   **JWT_SECRET 생성:**
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

4. **데이터베이스 설정**
   - 같은 페이지에서 "Storage" 탭 클릭
   - "Create Database" → "Postgres" 선택
   - 이름: `lovemessenger-db` 입력
   - "Create" 클릭
   - 환경 변수 자동 추가됨 ✅

5. **배포!**
   - "Deploy" 버튼 클릭
   - 2-3분 기다리기 ☕
   - 완료되면 URL 받음: `https://your-app.vercel.app`

---

## ✅ 확인하기

배포 완료되면:

### 1. 웹 앱 열기
```
https://your-app.vercel.app
```
브라우저에서 LoveMessenger 앱이 실행됩니다! 💕

### 2. API 확인
```
https://your-app.vercel.app/health
```
서버 상태 확인

---

## 🎨 화면 바로 보기

1. 배포 URL 열기
2. "회원가입" 클릭
3. 정보 입력하고 가입
4. 홈 화면 확인! ✨

**모든 기능을 웹 브라우저에서 테스트할 수 있습니다!**

- ✅ 로그인/회원가입
- ✅ 프로필
- ✅ 매칭 (카드 스와이프)
- ✅ 채팅
- ✅ 기념일
- ✅ 위시리스트
- ✅ 다국어 전환

---

## 🔄 코드 수정 후 재배포

```bash
# 수정 후
git add .
git commit -m "수정 내용"
git push

# Vercel이 자동으로 재배포합니다!
```

---

## 💡 팁

### 배포 로그 확인
- Vercel 대시보드 → Deployments → 최신 배포 클릭
- "Building" / "Function Logs" 탭에서 에러 확인

### 환경 변수 추가/수정
- Vercel 대시보드 → Settings → Environment Variables
- 변경 후 "Redeploy" 필요

### 커스텀 도메인 (선택)
- Settings → Domains
- 원하는 도메인 추가 (예: lovemessenger.com)

---

## ⚠️ 알아두기

### 작동하는 기능:
- ✅ 웹에서 모든 UI 확인 가능
- ✅ REST API 완전 작동
- ✅ 데이터베이스 연동
- ✅ 로그인/회원가입
- ✅ 매칭, 채팅 메시지 전송

### 제한되는 기능:
- ⚠️ 실시간 Socket.IO (Vercel 서버리스 제한)
  - 채팅 메시지는 전송되지만 실시간 업데이트 안 됨
  - 새로고침하면 새 메시지 보임
- ⚠️ 파일 업로드 (추가 설정 필요)

---

## 🎉 완료!

이제 Vercel URL을 친구들과 공유하고 웹에서 앱을 테스트할 수 있습니다!

**배포 URL 예시:**
```
https://lovemessenger.vercel.app
```

---

## 📱 모바일에서도 보기

모바일 브라우저에서도 Vercel URL을 열면 반응형으로 작동합니다!

---

**문제 발생 시:**
- Vercel 대시보드에서 Logs 확인
- VERCEL_DEPLOYMENT.md 파일 참조
- Discord/커뮤니티에 질문

즐거운 개발 되세요! 💕

