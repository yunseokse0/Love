# 💕 러브메신저 (LoveMessenger)

따뜻한 감성의 분홍빛 파스텔톤 테마를 가진 연인을 위한 메신저 앱입니다.

## 🌟 주요 기능

### 📱 모바일 앱 (React Native)
- **회원가입/로그인**: JWT 인증, 프로필 사진, 자기소개
- **매칭 기능**: Tinder 스타일 카드 스와이프 UI로 관심사 기반 추천
- **실시간 채팅**: 텍스트, 이미지, 푸시 알림 지원
- **다국어 지원**: 한국어, 영어, 일본어, 중국어 (i18n)
- **자동 번역**: 상대방 언어로 메시지 자동 번역
- **기념일 다이어리**: 특별한 날을 기록하고 추억을 저장
- **사랑의 위시리스트**: 함께 하고 싶은 활동 공유

### 🎨 특별한 UI/UX
- **Emotion Bubble**: "사랑해", "보고싶어" 등 감정 키워드 감지 시 반짝이는 애니메이션
- **Warmth Indicator**: 상대방이 입력 중일 때 프로필 주변에 Glow 효과
- **Mood Light**: 밤 8시 이후 앱 테마가 핑크+보라톤으로 자동 전환
- **하트/별 애니메이션**: 메시지 전송 시 다양한 감성 효과

## 🛠️ 기술 스택

### Frontend
- **React Native** (Expo)
- **Redux Toolkit** - 상태 관리
- **react-i18next** - 다국어 지원
- **Socket.IO Client** - 실시간 통신
- **react-native-reanimated** - 애니메이션
- **Expo Linear Gradient** - 그라데이션 효과

### Backend
- **Node.js** + **Express**
- **MySQL** + **Sequelize ORM**
- **Socket.IO** - 실시간 채팅
- **JWT** - 인증
- **bcrypt** - 비밀번호 암호화
- **Google Translate API** - 메시지 자동 번역

## 📦 설치 및 실행

### 필요 사항
- Node.js 18 이상
- MySQL 8.0 이상
- Expo CLI (`npm install -g expo-cli`)
- (선택) Android Studio 또는 Xcode

### 1. 프로젝트 클론
```bash
cd Love
```

### 2. 프론트엔드 설정
```bash
# 의존성 설치
npm install

# Expo 앱 실행
npm start
```

Expo Go 앱에서 QR 코드를 스캔하거나, 에뮬레이터에서 실행하세요.

### 3. 백엔드 설정

#### 데이터베이스 생성
MySQL에 접속하여 데이터베이스를 생성합니다:
```sql
CREATE DATABASE lovemessenger CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

#### 환경 변수 설정
`server/.env` 파일을 생성하고 다음 내용을 입력하세요:
```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=lovemessenger
JWT_SECRET=your_very_secure_random_secret_key_here
GOOGLE_TRANSLATE_API_KEY=your_google_translate_api_key_optional
```

**중요**: 
- `JWT_SECRET`은 안전한 랜덤 문자열로 변경하세요
- `GOOGLE_TRANSLATE_API_KEY`는 선택사항입니다 (없으면 번역 기능이 원문 그대로 반환됩니다)

#### 서버 실행
```bash
cd server
npm install
npm start
```

서버가 성공적으로 시작되면:
- 데이터베이스 테이블이 자동으로 생성됩니다
- `http://localhost:3000` 에서 API가 실행됩니다
- Socket.IO 서버가 실시간 통신을 위해 대기합니다

### 4. 앱 아이콘 및 스플래시 화면

앱 아이콘과 스플래시 이미지는 이미 `app.json`에 설정되어 있습니다:
- **앱 아이콘**: `./Lovemessenger icon.png`
- **스플래시 이미지**: `./splash.png`

Expo를 통해 빌드하면 자동으로 적용됩니다.

## 📱 앱 사용 방법

### 회원가입 및 로그인
1. 앱 실행 시 로그인 화면이 표시됩니다
2. "회원가입" 버튼을 눌러 계정을 생성하세요
3. 이름, 이메일, 비밀번호, 자기소개, 관심사를 입력합니다

### 매칭
1. 홈 탭에서 "매칭" 탭으로 이동
2. Tinder 스타일 카드로 사용자를 탐색
3. 하트 버튼(좋아요) 또는 X 버튼(패스)을 선택
4. 상호 좋아요 시 매칭 성공! 💕

### 채팅
1. "채팅" 탭에서 매칭된 사용자 목록 확인
2. 채팅방 입력 시 실시간으로 메시지 전송
3. 감정 버튼(❤️ 😘 🌸)으로 빠른 감정 표현
4. 언어 버튼(🌐)으로 메시지 자동 번역 활성화

### 기념일 다이어리
1. 홈 화면에서 "기념일 다이어리" 카드 선택
2. 달력에서 날짜를 선택하고 기념일 추가
3. 특별한 날에 메시지와 사진을 저장하세요

### 사랑의 위시리스트
1. 홈 화면에서 "사랑의 위시리스트" 카드 선택
2. 함께 하고 싶은 활동을 추가
3. 상대방이 "나도 좋아" 버튼을 누르면 카드가 반짝입니다! ✨

### 다국어 전환
1. 홈 화면 우측 상단의 🌐 버튼 클릭
2. 원하는 언어 선택 (한국어, English, 日本語, 中文)
3. 앱 UI가 즉시 선택한 언어로 변경됩니다

## 🎨 테마 자동 전환
- **낮 모드** (오전 6시 ~ 오후 8시): 분홍빛 파스텔톤
- **밤 모드** (오후 8시 ~ 오전 6시): 핑크+보라톤

앱이 자동으로 시간을 감지하여 테마를 전환합니다.

## 🔧 개발 모드

### 서버 개발 모드 (nodemon)
```bash
cd server
npm install -g nodemon
npm run dev
```

### 프론트엔드 개발 모드
```bash
npm start
```

## 📝 API 엔드포인트

### 인증
- `POST /api/auth/register` - 회원가입
- `POST /api/auth/login` - 로그인
- `POST /api/auth/logout` - 로그아웃

### 사용자
- `GET /api/user/profile` - 프로필 조회
- `PUT /api/user/profile` - 프로필 수정

### 매칭
- `GET /api/matching/potential` - 매칭 가능한 사용자 조회
- `POST /api/matching/like/:userId` - 좋아요
- `POST /api/matching/pass/:userId` - 패스
- `GET /api/matching/matches` - 매칭 목록

### 채팅
- `GET /api/chat` - 채팅 목록
- `GET /api/chat/:chatId/messages` - 메시지 조회
- `POST /api/chat/:chatId/messages` - 메시지 전송
- `POST /api/chat/translate` - 메시지 번역

### 기념일
- `GET /api/anniversary` - 기념일 조회
- `POST /api/anniversary` - 기념일 추가
- `PUT /api/anniversary/:id` - 기념일 수정
- `DELETE /api/anniversary/:id` - 기념일 삭제

### 위시리스트
- `GET /api/wishlist` - 위시 조회
- `POST /api/wishlist` - 위시 추가
- `POST /api/wishlist/:id/like` - 위시 좋아요
- `DELETE /api/wishlist/:id` - 위시 삭제

## 🔌 Socket.IO 이벤트

### 클라이언트 → 서버
- `join_chat` - 채팅방 입장
- `leave_chat` - 채팅방 퇴장
- `send_message` - 메시지 전송
- `typing_start` - 입력 시작
- `typing_stop` - 입력 중지

### 서버 → 클라이언트
- `new_message` - 새 메시지
- `user_typing` - 상대방 입력 중
- `user_online` - 사용자 온라인
- `user_offline` - 사용자 오프라인
- `new_match` - 새로운 매칭

## 🌐 Google Translate API 설정 (선택사항)

자동 번역 기능을 사용하려면:

1. [Google Cloud Console](https://console.cloud.google.com/)에서 프로젝트 생성
2. Cloud Translation API 활성화
3. API 키 생성
4. `server/.env` 파일에 API 키 추가

API 키가 없어도 앱은 정상 작동하며, 번역 기능만 원문을 그대로 반환합니다.

## 📱 빌드 (배포용)

### Android APK 빌드
```bash
expo build:android
```

### iOS 빌드
```bash
expo build:ios
```

## 🚀 Vercel 배포

백엔드 API를 Vercel에 배포하려면:

1. **배포 가이드 확인**: `VERCEL_DEPLOYMENT.md` 파일 참조
2. **체크리스트**: `DEPLOYMENT_CHECKLIST.md` 확인
3. **빠른 배포**:
   ```bash
   # GitHub에 푸시
   git push
   
   # Vercel에서 자동 배포 또는
   vercel --prod
   ```

**중요**: Socket.IO는 Vercel 서버리스 환경에서 제한적으로 작동합니다.
실시간 채팅 기능을 위해서는 Pusher 또는 Ably 사용을 권장합니다.

## 🧪 테스트 계정

개발 및 테스트를 위해 다음과 같이 테스트 계정을 생성할 수 있습니다:

```javascript
// 회원가입 API를 통해 생성
{
  "name": "테스트 사용자1",
  "email": "test1@lovemessenger.com",
  "password": "test1234",
  "bio": "안녕하세요! 테스트 사용자입니다.",
  "interests": "영화, 음악, 여행",
  "age": 25
}
```

## 🐛 문제 해결

### 데이터베이스 연결 오류
- MySQL 서버가 실행 중인지 확인
- `.env` 파일의 데이터베이스 정보가 올바른지 확인
- 데이터베이스가 생성되었는지 확인

### Socket.IO 연결 오류
- 서버가 실행 중인지 확인
- `src/services/api.js`와 `src/services/socket.js`의 URL이 올바른지 확인
- 방화벽이 포트 3000을 차단하지 않는지 확인

### Expo 앱 실행 오류
```bash
# 캐시 정리 후 재실행
expo start -c
```

## 📄 라이선스

이 프로젝트는 개인 프로젝트이며, 교육 및 학습 목적으로 사용할 수 있습니다.

## 💖 개발자

러브메신저 팀

---

**Made with 💕 Love**

