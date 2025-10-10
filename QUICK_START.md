# ⚡ 빠른 시작 가이드

## 🎯 목표: 5분 안에 앱 실행하기!

### 📋 준비물
- Node.js 18+ 설치됨
- 터미널/명령 프롬프트

---

## 🚀 3단계로 시작하기

### 1️⃣ 의존성 설치 (1분)

```bash
# 백엔드 의존성 설치
cd server
npm install
cd ..

# 프론트엔드 의존성 설치
npm install
```

### 2️⃣ 백엔드 서버 실행 (1분)

```bash
cd server
npm start
```

**성공 메시지가 보이면 완료!**
```
✅ Database connected successfully!
✅ Database models synchronized!
💕 LoveMessenger Server is running on port 3000
```

### 3️⃣ 앱 실행 (1분)

**새 터미널 창을 열고:**
```bash
npm start
```

**스마트폰에서:**
1. Expo Go 앱 설치 (App Store/Play Store)
2. QR 코드 스캔
3. 완료! 🎉

---

## 📱 첫 사용자 만들기

1. 앱에서 "회원가입" 클릭
2. 정보 입력:
   - 이름: 테스트
   - 이메일: test@test.com
   - 비밀번호: test1234
   - 나이: 25
   - 자기소개: 안녕하세요!
   - 관심사: 영화, 음악
3. "가입하기" 클릭
4. 자동 로그인 완료! 💕

---

## 🎮 기능 테스트하기

### 매칭 기능:
1. 다른 이메일로 두 번째 계정 생성
2. "매칭" 탭으로 이동
3. 카드 스와이프 (❤️ 좋아요)
4. 서로 좋아요 → 매칭 성공!

### 채팅 기능:
1. "채팅" 탭 열기
2. 매칭된 사용자 선택
3. 메시지 전송!
4. 감정 버튼 (❤️ 😘 🌸) 사용

### 다국어:
1. 홈 화면 우측 상단 🌐 클릭
2. 언어 선택 (한국어, English, 日本語, 中文)
3. UI 즉시 변경!

---

## ⚠️ 문제 해결

### 서버가 시작되지 않음
```bash
# 포트가 이미 사용 중일 수 있음
# 다른 터미널에서 실행 중인 서버 종료 후 재시도
```

### Expo 앱이 로드되지 않음
```bash
# 캐시 정리
expo start -c

# 또는
npm start -- --clear
```

### 스마트폰과 연결 안 됨
```
✅ 확인:
- 스마트폰과 컴퓨터가 같은 Wi-Fi에 연결되어 있나요?
- 방화벽이 포트 3000을 차단하지 않나요?
```

---

## 📚 더 알아보기

- **자세한 설정**: `SETUP_GUIDE.md`
- **Vercel 배포**: `VERCEL_DEPLOYMENT.md`
- **전체 기능**: `README.md`

---

## 💡 개발 팁

### 서버 자동 재시작 (개발 모드)
```bash
cd server
npm run dev
```

### API 테스트
```bash
# Health check
curl http://localhost:3000/health

# 회원가입
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"테스트","email":"test@test.com","password":"test1234","age":25,"bio":"안녕!","interests":"영화"}'
```

---

**준비 완료!** 즐거운 개발 되세요! 💕

더 많은 정보가 필요하면 README.md를 확인하세요.

