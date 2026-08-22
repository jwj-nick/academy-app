# academy-app — Anthropic Academy 학습 지도 앱 (재구축)

> **자기완결 워크스페이스.** 이 폴더(`C:\01_Labs\academy-app`)에서 Claude를 실행해야 로컬 컨텍스트가 로드된다.
> SSOT는 `00_META/`. 이 파일은 **운영 포인터**(세션 규약 + 불변 원칙)만 담는다.
> 아이디어 정본: `C:\idea\2026-06-26_50-study-ideas.md` L.인박스 #75 — 요구사항 원문·경위는 거기에 있다.

## 미션
옛 `anthropic_skilljar_study`(Skilljar 13코스 기준)를 [academy.claude.com](https://academy.claude.com) 중심으로 완전히 다시 만든다. CCAR-F(`C:\01_Labs\ccar-f-study`)와 소재는 겹치지만 별도 트랙 — CCAR-F는 "자격증 합격"이 목표고, 이 프로젝트는 **Academy 코스 전체를 아우르는 학습 지도**가 목표다.

## 사용자 컨텍스트
- 20년+ video codec IP RTL 엔지니어. Claude 생태계 학습은 진행 중 — CCAR-F 준비와 배경지식이 겹친다.
- 옛 앱(`C:\Nick\30_Apps\anthropic_skilljar_study`, React+Vite)과 그 소스 데이터(`C:\Nick\10_Study\10_AL_Study\Anthropic_Courses\`)는 참조용으로 남아있다 — 그대로 이식하지 않고 academy.claude.com 기준으로 재해석한다.

## 새 세션 시작 ★
1. `00_META/MASTER_PLAN.md` → 현재 Phase 확인.
2. `00_META/sessions/` 최신 로그 → 지난 세션 요약과 "다음 액션" 확인.
3. `00_META/open_questions.md` 미결 항목 스캔 — Phase 0는 이 4개 질문을 푸는 것 자체가 목표.
4. 현재 위치 + 오늘 focus 1개를 제안하고 시작한다 (제안만 하고 바로 진행하지 말 것).
5. 오늘 변경 범위를 합의한 뒤 작업 → 원본→생성물 규칙 준수.

## 불변 원칙
- **공개 범위:** 단일 public repo 직행 (2026-08-22 Nick 확정 — "전체 공개"). study-quiz/uvm-drill과 같은 패턴: 워크스페이스 자체가 곧 배포 repo. 옛 앱이 이미 완전 공개였으므로 비공개 스터디 트랙을 따로 둘 이유가 없다. GitHub repo 생성·최초 push는 Phase 1 이후 배포 시점에 이 워크스페이스 세션에서 진행 (지금은 로컬 git만).
- **git 규율:** `git add -A` 금지 — 건드린 경로만 명시적 스테이징.
- **원본→생성물 규칙:** academy.claude.com 원문 + `Anthropic_Courses` 노트가 원본, 앱 콘텐츠(`content.js` 등)는 그 위에서 증류한 생성물. 원문 그대로 dump하지 않는다.
- **흡수=재해석:** 옛 앱·옛 소스 데이터는 복붙 대상이 아니라 재해석 대상. 구식이면 버린다.

## 디렉토리 구조
```
00_META/           SSOT — MASTER_PLAN·decisions·open_questions·세션 로그
10_content/         학습 콘텐츠/앱 소스 (Phase 1부터 실제 파일 생성 — 지금은 골격만)
.claude/skills/      세션 시작/종료 스킬
```

## 소통 워크플로우
- 세션 로그 = 라운드 누적: `00_META/sessions/YYMMDD_<주제>.md`, 끝에 "다음 액션" 1~2줄.
- 진도/단계 전환 → `MASTER_PLAN.md` · 의사결정 → `decisions.md` · 확인 필요 → `open_questions.md`.

## 답변 스타일
- 짧고 명료. 높은 수준 기술 토론. 질문은 완전한 문장으로 1~2개씩, 선택지 의미를 설명해서.
- 분석/작업 후 다음 단계 제안 또는 좋은 질문 1개.

## 로컬 스킬
| 명령 | 용도 |
|---|---|
| `/academy-start` | 세션 시작 — 재진입 카드 + 오늘 focus 제안 |
| `/academy-log` | 세션 종료 — 로그·MASTER_PLAN·미결질문 롤업 |
