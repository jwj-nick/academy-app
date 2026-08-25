# 미결 질문 — academy-app

> 확인·검증·결정이 필요한 항목. 해결되면 답과 날짜를 달고 ✅. 아이디어 정본(인박스 #75)이 짧아 미결 질문이 많다 — Phase 0의 실질 내용이 이 4개를 푸는 것이다.

- **Q01.** ✅ (2026-08-22) academy.claude.com의 실제 코스 구성이 옛 Skilljar 13코스와 어떻게 다른가. → 완전히 다른 구조. 7개 Collection(AI Fluency·Build with Claude·Claude for Work·Claude for You·K-12·Nonprofits·Small Business) × 콘텐츠 3종(Course/Tutorial/Use Case). sitemap 기준 코스 30+·튜토리얼 150+·유스케이스 300+, 전체 1000+ URL. 상세 = `sessions/260822_academy-survey.md`.
- **Q02.** ✅ (2026-08-22) 스택. → vanilla JS + localStorage, 빌드 없음 (study-quiz·uvm-drill 패턴). Layer 1 카탈로그(진도 체크)·Layer 2 학습카드 둘 다 정적 JSON+로컬 진도 저장으로 충분, React+Vite 빌드는 과함.
- **Q03.** ✅ (2026-08-22) 구 소스 데이터 정합성. → 사이트 구조 자체가 갈아엎어져 `Anthropic_Courses` 노트는 1차 소스로 못 씀. 참고용 정도, 이번 실사 결과가 SSOT.
- **Q04.** ✅ (2026-08-23) 옛 `anthropic_skilljar_study` repo 처리. → **병행 유지.** 새 앱의 "옛 자료" 탭이 옛 앱을 iframe으로 임베드하므로(decision #4) 옛 repo/Pages는 임베드 소스로 살아있어야 한다. 폐기/리다이렉트는 하지 않음.
- **Q05.** ✅ (2026-08-25) 레슨 노트 워크플로우. → **코스 단위 회고 세션**으로 확정(decisions #7). 코스 하나 끝날 때마다 Claude가 회고 질문 던지고, Nick 답을 증류해서 `catalog.js` `course.notes`에 기록. 레슨 단위 개별 작성 안 함.
- **Q06.** 🔲 (2026-08-25 제기) 사내 스터디 그룹 — 인원이 실제로 모일지, 첫 회차(세션1: AI Fluency Framework & Foundations)를 언제 시작할지 아직 미정. 커리큘럼(17회차)은 확정해둠(decisions #9), 실제 시작 시점은 Nick이 동료 반응 보고 결정.
