# MASTER_PLAN — academy-app

> ⭐ 진도 SSOT. Phase 전환·범위 변경은 반드시 이 파일에서 갱신한다.

## 현재 위치
**Phase 3 — 실제 학습 시작 대기. Q05 해결, 스터디 커리큘럼(17회차) 확정+배포.** (2026-08-25)

- **Repo:** https://github.com/jwj-nick/academy-app (public)
- **Live:** https://jwj-nick.github.io/academy-app/ — 데스크톱·모바일 실기기 확인 완료
- 배포 파이프라인: `main` push → GitHub Actions (`.github/workflows/deploy.yml`) → Pages (`10_content/`가 사이트 루트)
- 디자인: 세리프 헤딩(Fraunces)·컬렉션별 진도 링·마이크로 인터랙션(체크 애니메이션·코스완료 축하) 적용 완료

## 앱 구조 (확정, decisions #2~4, #6, #9)
왼쪽 사이드바(컬렉션→코스 트리, 토글 가능) + 라우트 4종:
- **대시보드(`#/`)**: 전체 레슨 진도 스탯 + **📚 스터디 커리큘럼 17회차**(현재 회차 자동 하이라이트) + 컬렉션별 진도 링 + "지금 진행중" + "★ 관심 코스(시작 전)"
- **컬렉션 개요(`#/collection/<id>`)**: 해당 컬렉션 코스 목록(진도 분수 포함) + 튜토리얼/유스케이스 링크
- **코스 상세(`#/course/<id>`)**: 레슨 단위 체크박스(sitemap.xml 실사로 확보한 실제 레슨 제목+딥링크) + "핵심 내용"(Nick이 실제로 들은 만큼만, 현재 전부 빈 상태)
- **옛 자료(`#/archive`)**: anthropic_skilljar_study 앱을 iframe으로 그대로 임베드 (decision #4, 옵션 a)

컬렉션 순서: AI Fluency가 최상단(decision #6). 진도는 레슨 단위(localStorage)로 추적, 코스/회차 상태는 자동 유도.
스터디 커리큘럼(`curriculum.js`, decision #9): 17회차 — 우선순위 코스 9개 + Building with the Claude API를 8회차로 자연 분할. "지금 여기"=순서상 첫 미완료 회차.

## Phase 계획
| Phase | 내용 | 상태 |
|---|---|---|
| 0 | 방향 확정 — academy.claude.com 코스 구성 실사(Q01), 스택 결정(Q02), 소스 데이터 정합성 확인(Q03), 옛 앱과의 관계 결정(Q04) | ✅ (Q04만 Phase 2 보류) |
| 1 | 콘텐츠 매핑/증류 — 카탈로그(`catalog.js`: 22코스+88리소스) + 레슨 데이터(`lessons.js`: sitemap.xml 실사, 415레슨) + 앱 골격 | ✅ (핵심 내용 채우기는 Phase 3에서 계속) |
| 2 | 앱 빌드+배포 — GitHub public repo(jwj-nick/academy-app) 생성+push, Pages 배포, 디자인 격상, 모바일 그리드 버그 수정. Q04 해결 | ✅ (2026-08-23~24) |
| 3 | 실제 학습 시작 — Q05 해결(코스 단위 회고 세션), 스터디 커리큘럼 17회차 확정+배포(decision #8·#9). 남은 일 = 실제로 코스 하나 듣고 첫 회고 세션 해보기, Q06(사내 스터디 시작 시점) | 🔄 진행 중 |

## 마일스톤 / 일정
정해진 기한 없음 — Phase 0에서 필요하면 확정.
