# ⚡ Vercel 빠른 배포 가이드

5분 안에 Vercel에 배포하는 방법입니다.

## 🚀 빠른 배포 (3단계)

### 1단계: GitHub에 푸시

```bash
git add .
git commit -m "Vercel 배포 설정"
git push origin main
```

### 2단계: Vercel에서 배포

1. https://vercel.com/new 접속
2. GitHub 저장소 **yunseokse0/Love** 선택
3. **Deploy** 클릭

### 3단계: 환경 변수 설정

배포 후 Vercel 대시보드에서:

**Settings** → **Environment Variables** → 다음 추가:

```env
POSTGRES_URL=your_database_url
JWT_SECRET=your_secret_key
NODE_ENV=production
```

### 4단계: 환경 변수 추가 후 재배포

**Deployments** 탭 → **⋮** → **Redeploy** 클릭

## ✅ 테스트

배포가 완료되면 브라우저에서:
```
https://your-project.vercel.app/health
```

## 📱 앱 연결

`src/services/api.js` 수정:

```javascript
const API_URL = 'https://your-project.vercel.app/api';
```

---

**완료!** 🎉

백엔드 API가 Vercel에서 실행됩니다.

