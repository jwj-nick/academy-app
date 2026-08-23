# MASTER_PLAN — academy-app

> ⭐ 진도 SSOT. Phase 전환·범위 변경은 반드시 이 파일에서 갱신한다.

## 현재 위치
**Phase 1 — 콘텐츠 매핑/증류, 진행 중** (2026-08-23 앱 골격 완성)

## 앱 구조 (확정, decisions #2~4)
3탭 구조:
- **학습 지도**: 7개 컬렉션 카탈로그(코스 22개 전체 메타데이터 + 진도 체크) + 튜토리얼/유스케이스 링크(88개)
- **코스 상세**: 코스 클릭 시 드릴다운 — 진도 상태 + "핵심 내용"(Nick이 실제로 들은 만큼만 채움, 현재 전부 빈 상태) + 원문 링크
- **옛 자료**: anthropic_skilljar_study 앱을 iframe으로 그대로 임베드 (decision #4, 옵션 a)

## Phase 계획
| Phase | 내용 | 상태 |
|---|---|---|
| 0 | 방향 확정 — academy.claude.com 코스 구성 실사(Q01), 스택 결정(Q02), 소스 데이터 정합성 확인(Q03), 옛 앱과의 관계 결정(Q04) | ✅ (Q04만 Phase 2 보류) |
| 1 | 콘텐츠 매핑/증류 — 카탈로그 데이터(`10_content/js/catalog.js`) + 앱 골격(`index.html`/`style.css`/`app.js`) 완성. 남은 일 = ① nonprofits 유스케이스 URL 갭 메우기 ② Nick이 실제 코스 들으면서 코스 상세 "핵심 내용" 채우기(진행형, Phase 2 이후도 계속) | 🔄 골격 완료, 콘텐츠 채우기 진행형 |
| 2 | 앱 빌드+배포 — 첫 GitHub public repo 생성+push, GitHub Pages 배포, Q04 최종 결정 | 🔜 |

## 마일스톤 / 일정
정해진 기한 없음 — Phase 0에서 필요하면 확정.
