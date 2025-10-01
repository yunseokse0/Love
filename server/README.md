# LoveMessenger Backend Server

러브메신저 앱의 백엔드 서버입니다.

## 설정 방법

### 1. 환경 변수 설정

`.env` 파일을 생성하고 다음 내용을 입력하세요:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=lovemessenger
JWT_SECRET=your_very_secure_random_secret_key_here
GOOGLE_TRANSLATE_API_KEY=your_google_translate_api_key_optional
```

### 2. 데이터베이스 생성

MySQL에 접속하여 데이터베이스를 생성합니다:

```sql
CREATE DATABASE lovemessenger CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 3. 의존성 설치

```bash
npm install
```

### 4. 서버 실행

```bash
# 프로덕션
npm start

# 개발 모드 (nodemon)
npm run dev
```

## API 문서

자세한 API 문서는 루트 디렉토리의 README.md를 참조하세요.

## 데이터베이스 스키마

- **users**: 사용자 정보
- **matches**: 매칭 정보
- **chats**: 채팅방
- **messages**: 메시지
- **anniversaries**: 기념일
- **wishlists**: 위시리스트

모든 테이블은 서버 시작 시 자동으로 생성됩니다.

