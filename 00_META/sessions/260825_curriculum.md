# 260825 — Q05 해결 + 사내 스터디 커리큘럼

## 1라운드 — Q05: 레슨 노트 워크플로우
Nick: "노트 정리를... 실제로 시간 낼 수 있을지 ㅠㅠ" — 워크플로우가 아니라 **작성 부담 자체**가 문제라고 판단.

**해결 (decisions #7):** 레슨 단위(415개) 개별 작성은 안 함. 대신:
- 공부할 땐 체크박스만 누른다(이미 하는 것).
- 코스 하나 끝날 때마다 세션에서 짧은 회고 대화 — Claude가 "제일 인상적이었던 거?" 같은 질문 던지고, Nick은 편하게 말로 답. 그 답을 Claude가 노트로 증류해서 `catalog.js` `course.notes`에 커밋.
- 부가 효과: 회고=능동회상(active recall)이라 uvm-drill/vocab-app의 spaced-repetition 원리와 같은 효과를 겸함.
- 빈도는 레슨이 아니라 **코스 단위**(22개면 현실적, 415개면 불가능).

## 2라운드 — 사내 스터디 그룹 확장
Nick 제안: "회사에서 관심있는 사람들이랑 스터디 그룹처럼 진행하면 어떨까?"

**경계 설정 (decisions #8):** 이 repo는 public이므로 참여자 이름·사내 논의 내용은 절대 안 넣음. 이 앱은 "무엇을 언제 듣는지"만 담는 공개 커리큘럼 역할, 스터디 운영(누가 참여·토론 내용)은 회사 내부 채널(Slack/Teams) 몫으로 분리.

**진행 방식:** 격주 30분 싱크. 각자 회차 분량 미리 듣고 옴 → 발표자 로테이션 5분 + 전원 라운드 "제일 인상적이었던 것 하나씩"(1라운드 회고 방식을 그룹으로 그대로 확장 — 개인 학습이랑 같은 루틴).

## 3라운드 — 커리큘럼 확정 + 앱 반영 (자율진행)
Nick: "전체 커리큘럼이 보이도록, 이번 회차 강조" → 대시보드에 바로 반영 요청.

**17회차 커리큘럼 확정 (decision #9), `10_content/js/curriculum.js`:**
- 세션 1~9: 우선순위(★) 코스 중 API 3종 제외 순서대로 — AI Fluency Framework & Foundations → AI Capabilities and Limitations → Claude Code 101 → Claude Code in Action → Claude Platform 101 → Introduction to Agent Skills → Introduction to Subagents → Introduction to MCP → MCP Advanced Topics.
- 세션 10~17: **Building with the Claude API**(9hr/75레슨, 한 회차로는 절대 못 끝냄)를 sitemap 실사로 이미 확보한 8개 퀴즈 경계로 자연 분할 — Part 1/8(API 기초) ~ Part 8/8(에이전트&워크플로우). 새 리서치 없이 기존 `lessons.js` 데이터로 커버(75개 slug 정확히 일치, node 스크립트로 검증).
- Bedrock/Vertex AI 버전은 API 코스와 내용 중복이라 커리큘럼에서 뺌(필요해지면 개별 추가).

**구현:**
- `sessionProgress(session)` — `lessonSlugs`가 있으면 그 부분집합만, 없으면 코스 전체로 진도 계산.
- `currentSessionNumber()` — 순서상 첫 미완료 회차를 "지금 여기"로 자동 유도(수동 주차 관리 없음, 기존 자동유도 패턴과 일관).
- 대시보드에 "📚 스터디 커리큘럼" 섹션 신설(스탯카드 바로 아래, 컬렉션 링보다 위) — 번호 배지 + 코스명(+Part 라벨) + 미니 진도바 + 분수, 현재 회차는 accent 하이라이트+"▶ 지금 여기" 배지, 완료 회차는 dim 처리.

**검증:** 로컬 Chrome 헤드리스(`--headless=new`) + puppeteer-core(임시)로 실제 렌더링·진도 로직 확인 — 17행 정상 렌더, 세션1 완료 시뮬레이션 → "지금 여기"가 세션2로 정확히 이동, 사이드바·스탯카드 동시 갱신 확인. 데스크톱(1280px)·모바일(390px) 스크린샷 둘 다 정상. 검증 후 puppeteer-core 제거.

## 남은 것
- Q06: 사내 스터디 실제 시작 시점 미정(동료 반응 보고 Nick이 결정).
- Phase 3 본론: 실제로 세션 1(AI Fluency: Framework & Foundations)을 누군가 듣고 첫 회고 세션 해보는 것.

## 다음 액션
1. 커밋·배포.
2. Q06 — 동료들에게 커리큘럼 공유해볼지, 아니면 Nick 혼자 먼저 세션 1~2 해보고 검증할지.
