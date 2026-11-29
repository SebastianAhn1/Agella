# 아젤라(Agella) 판매 사이트

축산 농가를 대상으로 아젤라(이산화염소수)를 소개하고, 제품 문의·샘플 요청을 받는 사이트입니다.
React + Vite + TypeScript, 한국어(`/`) · 영어(`/en/`) · 베트남어(`/vi/`).

## 폴더 구조
- `src/i18n/` — 언어별 문구·가격·연락처 (`ko.ts`, `en.ts`, `vi.ts`). **문구를 고칠 때는 이 파일만 수정합니다.**
- `src/components/` — 섹션별 화면
- `src/theme.css` — 디자인(색·글꼴·간격). Apple 디자인 시스템 기준
- `src/lib/submitInquiry.ts` — 문의 양식 전송
- `index.html`, `en/index.html`, `vi/index.html` — 언어별 시작 페이지
- `public/` — 로고, 특허 문서 이미지

## 내 컴퓨터에서 실행
Node.js 22 이상이 필요합니다.

```bash
npm install
npm run dev      # 개발용 미리보기: http://127.0.0.1:5173
npm run build    # 배포용 파일 생성 → dist/
```

## 문의 양식 접수 주소
`.env.example` 을 `.env` 로 복사하고 `VITE_FORM_ENDPOINT` 에 Formspree 등의 접수 주소를 넣습니다. 비워 두면 보내기 버튼이 메일 앱을 엽니다.

## 배포 (GitHub Pages)
`main` 브랜치에 올리면 `.github/workflows/deploy.yml` 이 자동으로 빌드해 공개합니다.
1. 저장소 **Settings → Pages → Source** 를 **GitHub Actions** 로 설정
2. **Settings → Secrets and variables → Actions → Variables** 에 `VITE_FORM_ENDPOINT` 등록
