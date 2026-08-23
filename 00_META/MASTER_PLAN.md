# MASTER_PLAN — academy-app

> ⭐ 진도 SSOT. Phase 전환·범위 변경은 반드시 이 파일에서 갱신한다.

## 현재 위치
**Phase 2 — 배포 완료, 콘텐츠 채우기 진행형** (2026-08-23 public repo + Pages 배포)

- **Repo:** https://github.com/jwj-nick/academy-app (public)
- **Live:** https://jwj-nick.github.io/academy-app/
- 배포 파이프라인: `main` push → GitHub Actions (`.github/workflows/deploy.yml`) → Pages (`10_content/`가 사이트 루트)

## 앱 구조 (확정, decisions #2~4, #6)
왼쪽 사이드바(컬렉션→코스 트리, 토글 가능) + 라우트 4종:
- **대시보드(`#/`)**: 전체 레슨 진도 스탯 + "지금 진행중" 코스 목록 + "★ 관심 코스(시작 전)" 추천
- **컬렉션 개요(`#/collection/<id>`)**: 해당 컬렉션 코스 목록(진도 분수 포함) + 튜토리얼/유스케이스 링크
- **코스 상세(`#/course/<id>`)**: 레슨 단위 체크박스(sitemap.xml 실사로 확보한 실제 레슨 제목+딥링크) + "핵심 내용"(Nick이 실제로 들은 만큼만, 현재 전부 빈 상태)
- **옛 자료(`#/archive`)**: anthropic_skilljar_study 앱을 iframe으로 그대로 임베드 (decision #4, 옵션 a)

컬렉션 순서: AI Fluency가 최상단(decision #6). 진도는 레슨 단위(localStorage)로 추적, 코스 상태(시작전/진행중/완료)는 자동 유도.

## Phase 계획
| Phase | 내용 | 상태 |
|---|---|---|
| 0 | 방향 확정 — academy.claude.com 코스 구성 실사(Q01), 스택 결정(Q02), 소스 데이터 정합성 확인(Q03), 옛 앱과의 관계 결정(Q04) | ✅ (Q04만 Phase 2 보류) |
| 1 | 콘텐츠 매핑/증류 — 카탈로그(`catalog.js`: 22코스+88리소스) + 레슨 데이터(`lessons.js`: sitemap.xml 실사, 415레슨) + 앱(`index.html`/`style.css`/`app.js`, 사이드바+대시보드) 완성, jsdom으로 기능 검증 완료. 남은 일 = ① nonprofits 유스케이스 URL 갭 ② Nick이 실제 코스 들으면서 "핵심 내용" 채우기(진행형, Phase 2 이후도 계속) ③ Nick 실브라우저 시각 확인 | 🔄 골격+데이터 완료, 콘텐츠 채우기 진행형 |
| 2 | 앱 빌드+배포 — 첫 GitHub public repo 생성+push, GitHub Pages 배포, Q04 최종 결정 | 🔜 |

## 마일스톤 / 일정
정해진 기한 없음 — Phase 0에서 필요하면 확정.
