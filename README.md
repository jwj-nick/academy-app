# academy-app — Claude Academy 학습 지도

[academy.claude.com](https://academy.claude.com)의 코스를 **하나하나 제대로 듣고 공부**하기 위한 개인 학습 지도 앱.

**Live: https://jwj-nick.github.io/academy-app/**

옛 `anthropic_skilljar_study`(React+Vite, Skilljar 13코스)를 현재 Academy 사이트 기준으로 완전히 다시 만들었다. 옛 앱은 이 앱의 "옛 자료" 탭에 그대로 임베드되어 있다.

## 무엇이 있나
- **대시보드** — 전체 레슨 진도(415레슨/22코스), 지금 진행중인 코스, 시작 전 관심 코스.
- **왼쪽 사이드바** — 7개 컬렉션(AI Fluency, Build with Claude, Claude for Work, …) → 코스 트리. 코스별 진행 상태점 + 완료 분수.
- **코스 상세** — 실제 레슨 목록(sitemap 실사) + 레슨 단위 체크박스 + Academy 딥링크 + "핵심 내용"(실제로 들은 코스만 채워짐).
- **옛 자료** — 구 anthropic_skilljar_study 앱 임베드.

진도는 브라우저 localStorage에만 저장된다(서버 없음).

## 스택
바닐라 HTML/CSS/JS, 빌드 없음. `main` push → GitHub Actions → GitHub Pages 배포 (`10_content/`가 사이트 루트).

## 구조
- `00_META/` — 진행 SSOT (`MASTER_PLAN.md`), 결정 기록(`decisions.md`), 미결 질문, 세션 로그.
- `10_content/` — 앱 소스.
  - `js/catalog.js` — 컬렉션/코스/리소스 카탈로그 (2026-08 실사).
  - `js/lessons.js` — 코스별 실제 레슨 목록 (sitemap.xml 실사, 구조 사실만).
  - `js/app.js` — 라우터/렌더링. `index.html`, `css/style.css`.

## 원칙
- **원본→생성물**: academy.claude.com 원문이 원본. 앱의 "핵심 내용"은 실제로 학습한 것만 재해석해 증류 — 원문 dump 없음.
- 카탈로그·레슨 목록은 구조 사실(제목·URL·개수)만 담는다.

## 관련
- 옛 앱: [anthropic_skilljar_study](https://jwj-nick.github.io/anthropic_skilljar_study/)
- 같은 패턴의 다른 앱: [uvm-drill](https://jwj-nick.github.io/uvm-drill/), [study-quiz](https://jwj-nick.github.io/study-quiz/), [ccar-f](https://jwj-nick.github.io/ccar-f/)
