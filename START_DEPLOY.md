# 🚀 LoveMessenger Vercel 배포

배포를 시작하세요!

## 📋 배포 준비 완료

✅ Vercel 설정 완료  
✅ 서버 코드 준비 완료  
✅ 데이터베이스 모델 준비 완료  
✅ 환경 변수 템플릿 준비 완료  

## ⚡ 지금 바로 배포하기

### 방법 1: Vercel 웹사이트 (추천)

1. **GitHub 저장소 확인**: https://github.com/yunseokse0/Love
2. **Vercel 접속**: https://vercel.com/new
3. **Import Git Repository** 클릭
4. **yunseokse0/Love** 선택
5. **Deploy** 클릭

### 방법 2: Vercel CLI

```bash
# Vercel CLI 설치
npm install -g vercel

# 로그인
vercel login

# 배포
vercel --prod
```

## 🔑 환경 변수 설정

배포 후 **반드시** 환경 변수를 추가하세요:

### Vercel 대시보드에서

1. **Settings** → **Environment Variables**
2. 다음 변수 추가:

```env
POSTGRES_URL=your_postgres_url
JWT_SECRET=your_32_char_secret_key
NODE_ENV=production
```

### JWT_SECRET 생성

터미널에서 실행:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### PostgreSQL 데이터베이스

Vercel 내장 Postgres 사용:
1. Vercel 대시보드 → **Storage**
2. **Create Database** → **Postgres**
3. 자동으로 `POSTGRES_URL` 추가됨

또는 Supabase 사용:
- https://supabase.com → 새 프로젝트
- Connection String 복사
- Vercel 환경 변수에 추가

## ✅ 배포 후 확인

배포가 완료되면:

1. 브라우저에서 접속:
   ```
   https://your-project.vercel.app
   ```

2. Health Check:
   ```
   https://your-project.vercel.app/health
   ```

3. 예쁜 LoveMessenger 페이지가 보이면 성공! 💕

## 📱 모바일 앱 연결

`src/services/api.js` 파일 수정:

```javascript
const API_URL = 'https://your-project.vercel.app/api';
```

앱 재시작:
```bash
npm start
```

## 🎉 완료!

배포가 완료되면 모바일 앱이 Vercel 백엔드와 연결됩니다!

---

**문제가 있나요?**
- `VERCEL_SETUP.md` - 상세 가이드
- `DEPLOYMENT_CHECKLIST.md` - 체크리스트
- Vercel 공식 문서: https://vercel.com/docs

**Made with 💕 Love**

