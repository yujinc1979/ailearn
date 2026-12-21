# 나의 배움 서재 — 읽고, 배우고, 내 것으로

책·영상·외국어·코딩·자격증·취미까지 배운 것을 기록하고, AI 요약과 확인 문제로 1·3·7일 간격 복습을 하는 개인 학습 사이트예요.

- `index.html` — 사이트 전체(빌드 도구 없이 한 파일, 휴대폰 화면 기준)
- `supabase.sql` — Supabase 테이블과 보안(RLS) 설정
- `images/` — 홈·로그인·복습 완료 화면 사진
- `prototypes.html`, `prototype-a~c/` — 처음 만든 시제품 3종

## Supabase 연결
1. Supabase SQL Editor에서 `supabase.sql` 실행
2. `index.html` 맨 위 `APP_CONFIG`에 Project URL과 publishable(anon) key 입력
3. Authentication → URL Configuration → Redirect URLs에 사이트 주소 추가

`APP_CONFIG`를 비워 두면 이 브라우저에만 저장되는 체험 모드로 열려요.
