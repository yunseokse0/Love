# 러브메신저 설치 가이드

이 가이드는 러브메신저 앱을 처음 설치하고 실행하는 방법을 단계별로 설명합니다.

## 🎯 사전 준비사항

다음 프로그램들을 설치해주세요:

### 필수
1. **Node.js** (버전 18 이상)
   - [https://nodejs.org/](https://nodejs.org/) 에서 다운로드
   - 설치 확인: `node --version`

2. **MySQL** (버전 8.0 이상)
   - Windows: [MySQL Installer](https://dev.mysql.com/downloads/installer/)
   - Mac: `brew install mysql`
   - 설치 확인: `mysql --version`

3. **Expo CLI**
   ```bash
   npm install -g expo-cli
   ```

### 선택사항 (모바일 앱 테스트용)
- **Expo Go** 앱 (iOS/Android 실기기 테스트용)
  - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
  - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

- **Android Studio** (안드로이드 에뮬레이터용)
- **Xcode** (iOS 시뮬레이터용 - Mac만 가능)

## 📝 단계별 설치

### 1단계: 데이터베이스 설정

#### MySQL 서버 시작
```bash
# Windows
# MySQL을 서비스로 시작

# Mac
brew services start mysql

# 또는 직접 실행
mysql.server start
```

#### 데이터베이스 생성
```bash
# MySQL에 접속 (비밀번호 입력)
mysql -u root -p

# MySQL 콘솔에서 다음 명령 실행:
CREATE DATABASE lovemessenger CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;
```

### 2단계: 백엔드 서버 설정

#### 환경 변수 파일 생성
```bash
cd server
```

`server/.env` 파일을 생성하고 다음 내용을 입력:
```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=여기에_MySQL_비밀번호_입력
DB_NAME=lovemessenger
JWT_SECRET=랜덤한_비밀키_문자열_예시_abc123xyz789
GOOGLE_TRANSLATE_API_KEY=
```

**주의사항:**
- `DB_PASSWORD`는 MySQL 설치 시 설정한 비밀번호를 입력하세요
- `JWT_SECRET`은 안전한 랜덤 문자열로 변경하세요 (최소 32자 권장)
- `GOOGLE_TRANSLATE_API_KEY`는 선택사항입니다 (없어도 앱 작동)

#### 의존성 설치 및 서버 실행
```bash
npm install
npm start
```

**성공 메시지 확인:**
```
✅ Database connected successfully!
✅ Database models synchronized!
💕 LoveMessenger Server is running on port 3000
```

이 메시지가 보이면 서버가 정상적으로 실행된 것입니다!

### 3단계: 프론트엔드 앱 설정

새 터미널 창을 열고:

```bash
# 프로젝트 루트 디렉토리로 이동
cd ..  # server 폴더에서 나옴

# 의존성 설치
npm install

# Expo 앱 실행
npm start
```

### 4단계: 앱 실행

Expo 개발 서버가 시작되면 다음 옵션 중 하나를 선택:

#### 옵션 A: 스마트폰으로 테스트
1. Expo Go 앱을 스마트폰에 설치
2. 터미널에 표시된 QR 코드를 스캔
3. 앱이 자동으로 로드됩니다

#### 옵션 B: 에뮬레이터/시뮬레이터
```bash
# Android 에뮬레이터
npm run android

# iOS 시뮬레이터 (Mac만 가능)
npm run ios
```

## 🧪 첫 사용자 생성하기

1. 앱이 실행되면 "회원가입" 버튼 클릭
2. 다음 정보 입력:
   - 이름: 아무거나
   - 이메일: test@example.com
   - 비밀번호: test1234
   - 자기소개: 안녕하세요!
   - 관심사: 영화, 음악

3. "가입하기" 버튼 클릭

4. 자동으로 로그인되어 홈 화면으로 이동합니다!

## 🔧 문제 해결

### "Database connection failed" 오류
- MySQL 서버가 실행 중인지 확인: `mysql.server status`
- `.env` 파일의 DB 정보가 정확한지 확인
- MySQL 비밀번호가 올바른지 확인

### "Cannot connect to server" 오류 (앱에서)
- 백엔드 서버가 실행 중인지 확인
- 스마트폰과 컴퓨터가 같은 Wi-Fi에 연결되어 있는지 확인
- `src/services/api.js`의 API_URL을 컴퓨터의 로컬 IP로 변경:
  ```javascript
  const API_URL = 'http://192.168.x.x:3000/api'; // 컴퓨터의 IP 주소
  ```

### Expo 캐시 문제
```bash
expo start -c
```

### 포트 이미 사용 중 오류
```bash
# 다른 포트 사용 (server/.env 파일 수정)
PORT=3001
```

## 📱 다음 단계

앱이 성공적으로 실행되면:

1. **두 번째 계정 만들기**: 매칭 기능 테스트를 위해 다른 이메일로 가입
2. **매칭 테스트**: 매칭 탭에서 카드 스와이프
3. **채팅 테스트**: 상호 좋아요 후 채팅 기능 확인
4. **다국어 전환**: 홈 화면에서 🌐 버튼으로 언어 변경
5. **기념일 추가**: 홈 화면에서 기념일 다이어리 열기
6. **위시리스트 작성**: 함께 하고 싶은 일 추가하기

## 💡 개발 팁

### 서버 개발 모드 (자동 재시작)
```bash
cd server
npm run dev
```

### 데이터베이스 초기화 (모든 데이터 삭제)
```sql
mysql -u root -p
DROP DATABASE lovemessenger;
CREATE DATABASE lovemessenger CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
EXIT;
```

그 후 서버를 재시작하면 테이블이 다시 생성됩니다.

## 🌐 Google Translate API 설정 (선택사항)

자동 번역 기능을 활성화하려면:

1. [Google Cloud Console](https://console.cloud.google.com/) 접속
2. 새 프로젝트 생성
3. "API 및 서비스" → "라이브러리" → "Cloud Translation API" 검색 및 활성화
4. "사용자 인증 정보" → "API 키 만들기"
5. 생성된 API 키를 복사하여 `server/.env` 파일의 `GOOGLE_TRANSLATE_API_KEY`에 입력

**참고**: API 키가 없어도 앱은 정상 작동하며, 번역 기능만 원문을 그대로 반환합니다.

## 📞 도움말

문제가 계속되면:
1. 터미널의 오류 메시지 확인
2. 서버 로그 확인
3. `npm install`을 다시 실행
4. Node.js와 MySQL 버전 확인

---

설치 완료! 즐거운 개발 되세요! 💕

