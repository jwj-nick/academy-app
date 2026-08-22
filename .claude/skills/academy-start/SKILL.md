---
name: academy-start
description: academy-app 세션을 시작한다. 현재 상태 확인 → 재진입 카드 → 오늘 focus 1개 제안 → 본론. 호출 예시 — "/academy-start", "세션 시작하자".
allowed-tools: Read, Write, Glob, Grep, Bash
---

# academy-start — 세션 시작

1. **현재 상태 확인 (내부적으로만):** `00_META/MASTER_PLAN.md` → `sessions/` 최신 로그 → `open_questions.md`.
2. **재진입 카드:**
   ```
   📍 현재: [Phase / 지난 세션 한 줄 요약 — 내가 요약해 주기, 회상 질문 금지]
   🎯 오늘 제안: [MASTER_PLAN 기준 다음 항목 1개]
   ❓ 미결: [open_questions 중 오늘 건드릴 만한 것, 있으면]
   ```
   제안만 하고 Nick 확인 후 진행한다.
3. **본론 (앱형 모드, Phase 0은 리서치 우선):** Phase 0에서는 academy.claude.com 실사·스택 결정 등 Q01~Q04를 먼저 풀고, 코드/콘텐츠 파일을 미리 만들지 않는다. Phase 1 이후에는 오늘 변경 범위 합의 → 작업 → 원본→생성물 규칙 준수.
