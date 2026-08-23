# 260824 — Phase 2 마무리 확인 + Handoff

## 오늘 한 일
- Nick이 모바일 실기기에서 재확인 → **문제 없음 확인**.
- git 상태 점검: 어제(260823) 커밋 4개(`f9df83e`~`f390625`) 전부 `origin/main`에 push 완료, working tree clean. 추가로 push할 것 없음.
- `/academy-log`로 세션 종료 롤업: `MASTER_PLAN.md` Phase 상태 갱신(Phase 1·2 ✅ 완료 처리, Phase 3 "실제 학습 시작" 신설), `open_questions.md`에 **Q05 신규**(레슨 노트 워크플로우 — Nick이 생각 정리 중, 다음 세션 논의) 등록.

## 현재 상태 요약
- **Live:** https://jwj-nick.github.io/academy-app/ (public repo `jwj-nick/academy-app`, `main` push → Actions → Pages 자동 배포)
- **완성된 것:** 7컬렉션×22코스 카탈로그, 415레슨 실데이터(sitemap.xml 실사), 사이드바 IA(대시보드/컬렉션/코스상세/옛자료), 레슨 단위 진도(localStorage, 자동유도 코스상태), 세리프+진도링+마이크로인터랙션 디자인, 모바일 반응형(그리드 버그 수정 완료), 옛 앱 iframe 임베드.
- **아직 비어있는 것:** 22개 코스 전부 "핵심 내용"(레슨 노트) 미작성 — 원본→생성물 규칙상 Nick이 실제로 들은 것만 채워야 해서 의도된 빈 상태.

## Handoff — 다음에 할 일

### 🎯 다음 세션 최우선 (Phase 3 진입)
1. **Q05 먼저 풀기** — Nick이 "레슨 노트를 어떻게 정리할지" 생각 정리해서 가져오면, 그걸 기준으로 노트 포맷/워크플로우 확정. (참고 후보로만 언급됐던 것: uvm-drill 챕터 패턴 — TL;DR→본문→Gotcha→체크포인트. 확정 아님, Nick 안 먼저 들을 것.)
2. **첫 코스 선정 + 실제 수강 시작** — 후보로 거론됐던 것: AI Fluency: Framework & Foundations(공통 토대) 또는 Claude Code 101(CCAR-F D3와 직결). Q05 워크플로우가 정해지면 바로 첫 레슨 노트 작성 시작.

### 🔧 기능 백로그 (2026-08-23 3라운드에서 제안, 아직 미착수 — 우선순위 낮음, Nick이 필요하다고 판단할 때)
- "다음 레슨 이어서" 버튼(대시보드에서 진행중 코스의 첫 미완료 레슨으로 바로 점프)
- 학습 기록 히트맵(레슨 체크에 날짜 기록)
- sitemap.xml 재실사 diff 스크립트(Academy가 코스를 계속 추가하므로 카탈로그 노후화 대응)
- 진도 export/import — Nick이 "혼자 쓰는데 안 중요하다"고 명시적으로 보류시킴, 백로그에서 사실상 제외됨(필요해지면 재검토)

### 📎 알려진 갭
- nonprofits 컬렉션 일부 유스케이스(모금/프로그램/커넥터) URL 슬러그 미확인 — 카탈로그에서 제외된 상태, 후속 실사 필요시 진행

## 다음 세션 시작점
`/academy-start` 실행 → 이 파일 + `open_questions.md` Q05 확인 → Nick 레슨 노트 아이디어 듣고 Phase 3 착수.
