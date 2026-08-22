# 260822 — academy.claude.com 실사 + 앱 컨셉 확정

## 계기
Nick 요청: "앱 개편 아이디어 필요. 현재 아카데미 사이트 기준으로 강좌 하나하나 제대로 듣고 공부하고 싶음."
→ Phase 0의 실질 내용(Q01~Q04)과 정확히 맞물려 실사부터 진행.

## 실사 경과
- 브라우저 자동화(claude-in-chrome) 1차 시도 → academy.claude.com 페이지의 채팅 위젯("Fin AI Agent")이 지속적으로 활동해 script injection이 계속 타임아웃, screenshot/get_page_text/read_page 전부 실패 (로그인 전/후 동일 증상, 탭 재생성해도 동일).
- Nick이 직접 화면을 보고 URL 일부(AI Fluency "여기서 시작하기" 3개 + "Understand how AI behaves" 하위 10개 튜토리얼)를 제공.
- 이후 WebFetch로 전환 — `/collections/ai-fluency`, `/all`, `/sitemap.xml`, `/collections/build-with-claude`, `/collections/claude-for-work`는 정상 추출됨 (목록형 페이지는 SSR/정적이라 WebFetch로 충분). 개별 코스 상세 페이지(`/courses/...`)는 클라이언트 렌더링이라 WebFetch로는 제목만 나옴 — 레슨 단위 내용은 Layer 2 작업 시 실제로 들으며 확보해야 함.

## 사이트 구조 (Q01 답)
- **7개 Collection**: `ai-fluency` · `build-with-claude` · `claude-for-work` · `claude-for-you` · `k-12` · `nonprofits` · `small-business`
- **콘텐츠 3종**: Course(레슨+퀴즈) / Tutorial(단일 아티클) / Use Case(워크플로우 예시)
- **규모(sitemap 기준)**: 코스 30+, 튜토리얼 150+, 유스케이스 300+ — 전체 1000+ URL

### Build with Claude 컬렉션 (Nick 관심 최다 겹침)
| 코스 | 유형 | 규모 |
|---|---|---|
| Claude Code 101 | Course | 12레슨+퀴즈, 1hr |
| Claude Code in Action | Course | 9레슨+퀴즈, 1hr |
| Claude Platform 101 | Course | 13레슨+퀴즈, 1.5hr |
| Introduction to agent skills | Course | 6레슨, 1hr |
| Introduction to subagents | Course | 4레슨, 45min |
| Building with the Claude API | Course | 67레슨+8퀴즈, 9hr |
| Claude with Amazon Bedrock | Course | 65레슨+8퀴즈 |
| Claude with Google Cloud Vertex AI | Course | 66레슨+9퀴즈 |
| Introduction to Model Context Protocol | Course | 10레슨+퀴즈, 1hr |
| Model Context Protocol: Advanced Topics | Course | 11레슨+퀴즈, 1.5hr |
| Choosing the right effort level in Claude Code | Tutorial | 15min |
| Using Claude Code Remote Control | Tutorial | 3min |
| What is Claude Managed Agents? | Tutorial | 4min |

### AI Fluency 컬렉션 (공통 토대)
- **AI Fluency: Framework & Foundations** — 14레슨+퀴즈, 4hr
- **AI Capabilities and Limitations** — 13레슨+퀴즈, 3.5hr
- The 4 Properties of AI (튜토리얼, 7min) + "Understand how AI behaves" 하위 튜토리얼 10개(할루시네이션·아첨·편향·토큰/임베딩·컨텍스트 등, 각 4~20min)
- 대상별 파생 코스 다수(Builders/Educators/pK-12/Nonprofits/Small Business/Students) — Nick 범위 아님, 카탈로그엔 포함

### Claude for Work 컬렉션
- Claude 101(13레슨), Introduction to Claude Cowork(14레슨), 관리자/엔터프라이즈 가이드류 튜토리얼 다수. Claude Tag 튜토리얼 2개.

(K-12 / Nonprofits / Small Business 컬렉션은 이번 세션에서 상세 실사 안 함 — Layer 1 카탈로그 작업 시 `/all`·`/sitemap.xml` 재활용해서 채움.)

## 앱 컨셉 결정 (decisions #2, #3)
**2계층 구조:**
1. **Layer 1 — 카탈로그 지도**: 7개 컬렉션 전체를 메타데이터(제목·유형·레슨수·소요시간·원문 URL)로 구조화 JSON화 + 코스 단위 진도 체크(완료/진행중/미시작, localStorage). "Academy 전체를 아우르는 학습 지도" 미션을 채움.
2. **Layer 2 — 딥다이브 학습카드**: Nick이 실제로 들은 코스만, uvm-drill 챕터 패턴(TL;DR→본문 증류→Gotcha→체크포인트)으로 레슨 단위 카드를 점진적으로 쌓음. 원문 dump 아닌 재해석. "강좌 하나하나 제대로"를 채움.

**Q02 (스택):** vanilla JS + localStorage, 빌드 없음 — study-quiz/uvm-drill 패턴.
**Q03 (구 소스 데이터):** 사이트 구조가 갈아엎어져 1차 소스로 못 씀. 참고용.
**Q04 (구 앱 관계):** Phase 2 배포 시점으로 보류.

## 다음 액션
1. Phase 1 진입 여부 확인 (Q01~Q03 해결, Q04만 보류 상태 — 사실상 Phase 0 방향 확정 완료).
2. Phase 1 첫 작업: Layer 1 카탈로그 JSON 골격 만들기 (7개 컬렉션 × 코스/튜토리얼 메타데이터) — `/all`·`/sitemap.xml` 결과 재사용, K-12/Nonprofits/Small Business는 추가 실사 필요.
