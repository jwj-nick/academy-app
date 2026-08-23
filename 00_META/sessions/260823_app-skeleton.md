# 260823 — 앱 IA 확정 + Phase 1 골격 빌드 (자율진행)

## 계기
어제(260822) 세션에서 제안한 "Layer 1/Layer 2" 추상 개념이 Nick 입장에서 그림이 안 그려짐.
Nick 코멘트: "예전 내용은 그대로 하나의 탭 내부로 넣어버리고, 새로 공부하는 것 확인하고, 주요내용이 표시되어있고, 필요한 링크들 있는 앱."
→ 3탭 구체 IA로 재정의 (decisions #4), Nick이 "그대로 넣어버린다=iframe 임베드(a)" 확인 + "전체 작업 자율진행" 지시.

## 한 일
1. **앱 IA 확정** (decisions #4): 학습 지도 / 코스 상세 / 옛 자료(iframe) 3탭.
2. **카탈로그 데이터 완성** (`10_content/js/catalog.js`): 7개 컬렉션 전체 실사 완료(어제 3개 + 오늘 claude-for-you·k-12·nonprofits·small-business 4개 WebFetch). 코스 22개 dedup, 튜토리얼/유스케이스 88개(URL 확인된 것만).
3. **앱 골격 빌드**: `index.html`(3탭 셸) · `css/style.css`(라이트/다크 토큰, ccar-f 패턴) · `js/app.js`(해시 라우터: `#/` 학습지도, `#/course/<id>` 상세, `#/archive` 옛자료 iframe, 진도상태 localStorage).
4. **검증**: 브라우저 자동화(claude-in-chrome)로 로컬 서버(python http.server) 띄워 확인 시도 → academy.claude.com뿐 아니라 **example.com에서도** script injection 타임아웃 — 환경(확장) 전체 이슈로 확진, 우리 코드 문제 아님. 대신 `node --check`로 두 JS 파일 문법 검증 통과, `node -e`로 데이터 무결성 검증(중복 id 없음·컬렉션 참조 오류 없음·리소스 88건) 통과. 임시 로컬 서버는 정리(kill).

## 알려진 갭
- **nonprofits 컬렉션**: 모금/프로그램/측정/거버넌스/커넥터(Benevity·Blackbaud·Candid) 관련 유스케이스 다수가 실사 시 제목·소요시간만 확인되고 URL 슬러그 미확인 — 카탈로그에서 제외함(추측 URL 안 넣음). 후속 실사 필요.
- **코스 상세 "핵심 내용"**: 22개 코스 전부 빈 상태. Nick이 실제로 코스를 들을 때마다 `catalog.js`의 `course.notes`에 채워 넣는 방식(진행형, Phase 2 이후도 계속).
- **브라우저 시각 확인 미완료**: 환경 이슈로 스크린샷 확인 못 함. 다음 세션에 재시도하거나 Nick이 직접 `10_content/index.html`을 자기 브라우저로 열어 확인 필요.

## 다음 액션 (1라운드 종료 시점 — 이후 2라운드에서 진행)
1. Nick이 앱 직접 열어보고 톤/레이아웃/IA 피드백.
2. 피드백 반영 후 Phase 2(GitHub public repo 생성 + Pages 배포) 진행 여부 결정.
3. (선택) nonprofits URL 갭 후속 실사.

---

## 2라운드 — Nick 피드백 반영 (같은 날, 자율진행)

### Nick 피드백 4개
1. AI Fluency: Framework & Foundations의 실제 14레슨 세부 정보를 내 손 없이 가져올 수 있나?
2. 코스 상세 페이지 내용을 풍부하게.
3. 대시보드에서 "현재 학습중인 강좌", "N번 완료" 같은 진도 구분이 보이면 좋겠다.
4. AI Fluency가 Build with Claude보다 위에, 카테고리+세부 트리가 왼쪽 사이드바(토글 가능)로.

### 레슨 데이터 확보 경로 (기술적으로 중요한 발견)
- 개별 코스 페이지(`/courses/<id>`)는 Vite+TanStack Router **완전 클라이언트 렌더링 SPA**라 WebFetch/curl 모두 껍데기(제목만)만 받아옴 — `academyClient` 번들의 API 베이스 URL도 난독화돼 있어 리버스엔지니어링 포기.
- 대신 **`sitemap.xml`이 레슨 단위 URL을 전부 포함**하고 있는 걸 발견 (`/courses/<course>/<lesson-slug>` 형태, 총 415개 레슨 URL / 22개 코스 전부 매칭 성공). curl로 raw sitemap을 받아 코스별로 grep/매핑.
- 레슨 slug → 제목은 규칙 기반 생성(title-case + AI/API/MCP/RAG 등 약어 사전 + 어포스트로피 처리 + 랜덤 해시 접미사 제거). `10_content/js/lessons.js`로 저장 — **구조 사실(fact)**이라 원본→생성물 규칙 위반 아님(요약/이해 내용이 아니라 실제 페이지 목록).

### 앱 리모델링
- **IA 전환**: 상단 탭(학습지도/옛자료) → **왼쪽 사이드바**(컬렉션→코스 트리, 컬렉션별 `<details>` 접기/펼치기, 코스별 상태점+진도분수 표시) + 헤더의 "옛 자료" 링크. 사이드바 토글 버튼(☰) 추가, 모바일에서는 오버레이.
- **컬렉션 순서 변경**: AI Fluency를 COLLECTIONS 배열 맨 앞으로 이동 (decisions #6).
- **라우트 재설계**: `#/`(대시보드) · `#/collection/<id>`(컬렉션 개요, 예전 "학습 지도" 탭 내용 이관) · `#/course/<id>`(코스 상세) · `#/archive`.
- **대시보드 신설**: 전체 레슨 진도(N/M, %) · 진행중인 코스 수 · 완료한 코스 수 스탯카드 + "지금 진행중" 코스 목록(이어서 보기 링크) + "★ 관심 코스 (시작 전)" 추천 그리드.
- **진도 모델 전면 교체**: 코스 단위 3-상태 버튼(수동 클릭) → **레슨 단위 체크박스**(localStorage `academy-app-lessons-v1`, `{courseId:{slug:true}}`) + 코스 상태(시작전/진행중/완료)는 레슨 완료 수에서 **자동 유도**. 코스 상세에 레슨별 체크박스 + 번호 + 제목 + Academy 해당 레슨 딥링크.

### 검증 (환경 이슈 우회)
- claude-in-chrome이 이번에도 example.com조차 스크린샷 타임아웃 — 환경 이슈 지속 확인, 재시도 포기.
- 대신 **jsdom을 임시 설치**(`npm install --no-save jsdom`, 검증 후 `node_modules` 삭제·미커밋)해서 로컬 서버(`python -m http.server`)에 대해 실제 스크립트 실행 + DOM 렌더링을 headless로 검증:
  - 대시보드: 스탯카드 3개, 사이드바 7컬렉션·33개 코스-링크(중복 소속 포함), 첫 컬렉션 = AI Fluency 확인.
  - 코스 상세(`ai-fluency-framework-foundations`): 레슨 15개 전부 올바른 제목·딥링크로 렌더링, 체크박스 클릭 시뮬레이션 → 진도 "0/15"→"1/15" 반영, localStorage 값 정확.
  - 컬렉션 개요(`build-with-claude`): 코스 10개, 리소스 3개 렌더링 정상.
  - 크로스 체크: localStorage에 레슨 1개 완료 상태 주입 → 사이드바 분수(1/13)·상태점(in-progress)·대시보드 진행중 목록(1건) 전부 일치.
  - 콘솔 에러 없음(jsdom의 `scrollTo` 미구현 경고만, 실제 브라우저에서는 무해).

### 남은 갭
- nonprofits 컬렉션 일부 유스케이스 URL 미확인 (1라운드와 동일, 안 건드림).
- "핵심 내용"(notes)은 여전히 전부 빈 상태 — 구조(레슨 목록)와 이해(요약)는 분리 유지가 원칙.
- 실제 사람 브라우저로 시각 확인은 여전히 못함 — jsdom 검증으로 기능적 정확성은 높은 확신이지만, 톤/레이아웃/반응형 확인은 Nick 몫.

---

## 3라운드 — Phase 2 배포 (같은 날, Nick "git handling + deploy 바람" 지시)

- Nick이 로컬 확인 후 "업데이트 좋음" + 모바일 확인 위해 배포 요청.
- 공개 전 점검: 자격증명·민감정보 grep 스캔 → 클린. README를 배포 시점 기준으로 재작성.
- `.github/workflows/deploy.yml` 추가 — `main` push → Actions → Pages, `10_content/`를 사이트 루트로 업로드 (uvm-drill 패턴).
- `gh repo create jwj-nick/academy-app --public --push` → 첫 push 시 워크플로우가 Pages 활성화 전에 돌아 1회 실패(race), Pages를 `build_type=workflow`로 활성화 후 rerun → 성공.
- **Live: https://jwj-nick.github.io/academy-app/** — index/catalog.js/lessons.js/style.css 전부 200 확인.
- **Q04 해결**: 옛 repo는 병행 유지 (새 앱 "옛 자료" 탭의 iframe 소스라서 살아있어야 함).

## 다음 액션 (3라운드 종료 시점)
1. Nick 모바일에서 라이브 확인.
2. 개선 백로그(기능/내용/디자인) 논의 — 3라운드 답변 참조. 최우선 후보 = 진도 export/import(기기 간 동기화), 첫 코스 학습 시작(핵심 내용 채우기).

---

## 4라운드 — 디자인 격상 (같은 날, 자율진행)

Nick 지시: 디자인 3항목 바로 진행. export/import는 "혼자 쓰는데 중요하지 않다"로 백로그에서 제외. 레슨 노트 정리 방식은 Nick이 직접 생각해보고 다음 라운드에 논의(보류).

### 한 일
1. **세리프 헤딩 + 타이포 스케일**: Google Fonts `Fraunces`(가변 폰트, opsz 9..144) 도입 — h1~h3와 스탯카드 숫자에 적용, 코스/사이드바 등 목록형 텍스트는 가독성 위해 sans 유지. `--fs-*` 스케일 토큰(xs~2xl) 도입해 h2/h3 크기 일관화.
2. **컬렉션별 진도 시각화**: 대시보드에 SVG 링 그리드 신설(`ringSVG()` 헬퍼, stroke-dasharray/offset 기반, 완료 시 색 전환). 7개 컬렉션 각각 코스 전체 레슨 진도(%) 표시, 클릭 시 컬렉션 개요로.
3. **마이크로 인터랙션**:
   - 진도바 width 트랜지션(0.7s ease), 링 stroke-dashoffset 트랜지션(0.8s).
   - 레슨 체크 시 체크박스 pop 애니메이션(`checkPop` keyframe, 260ms 지연 후 실제 상태 반영 — 애니메이션이 재렌더에 묻히지 않게).
   - **코스 완료 축하**: 레슨 완료로 코스가 새로 100% 찍히는 순간 토스트("🎉 코스 완료 — <제목>") + 컨페티(14개, CSS keyframe) 표시, 3.6초 후 자동 제거.
   - `prefers-reduced-motion: reduce` 전역 가드 추가.

### 검증
- jsdom 재설치(임시) → 로컬 서버 대상: 대시보드 링 7개 정상 렌더(SVG 포함) · `introduction-to-subagents`(4레슨) 전체 체크 시뮬레이션 → 축하 토스트+컨페티 14개 정상 발생 확인. jsdomError는 여전히 `scrollTo` 미구현뿐(무해). 검증 후 jsdom·로컬서버 정리.

### 다음 액션 (4라운드 종료 시점)
1. Nick 라이브에서 디자인 톤 확인(특히 세리프 폰트 로딩·링 시각화).
2. 레슨 노트 정리 워크플로우 — Nick 아이디어를 다음 라운드에서 듣고 구체화.
3. Phase 2 계속: 첫 코스 실제 학습 시작 시점 논의.

---

## 5라운드 — 모바일 버그 수정 (같은 날, Nick 리포트: "폰에서 보니 사이드바가 고정되어 본문 자체가 제대로 안보임")

### 근본 원인 (2단 버그, 둘 다 CSS Grid 관련)
1. **auto-placement 버그**: `.sidebar`가 `display:none`(모바일 기본 닫힘) 또는 `position:fixed`(모바일 열림)가 되면 grid item 목록에서 완전히 빠지고, `main.content`가 유일한 grid item으로 남아 **암묵적으로 1번 트랙에 auto-place**됨 — 그 트랙이 `0px`(collapsed)든 `240px`(구 버전 open 규칙)든 본문이 거기 끼어 들어감.
2. **명시도(specificity) 버그**: 1을 고치려고 모바일 미디어쿼리에 `.layout { grid-template-columns: 1fr; }`를 넣었지만, 전역(데스크톱용) `.layout.sidebar-collapsed { grid-template-columns: 0 1fr; }`(클래스 2개, 명시도 0,0,2,0)가 모바일 규칙(클래스 1개, 0,0,1,0)보다 명시도가 높아 **미디어쿼리 안에서도 계속 이김** — 모바일 기본 상태(collapsed)에서 여전히 `0px 390px` 2트랙이 됨. `main.content{grid-column:2}`로 1을 고쳤더니 이번엔 모바일에 트랙이 1개뿐이라 2번 트랙이 **암묵 트랙**이 되며 컨텐츠 크기만큼 넓어져 헤딩이 세로로 한 글자씩 줄바꿈되는 새 증상 발생 → 모바일에서 `main{grid-column:1}`로 되돌리고, `.layout, .layout.sidebar-collapsed, .layout.sidebar-open`을 전부 명시해 명시도를 맞춰서 최종 해결.
3. 여담: 이 조사 과정에서 **데스크톱에서도 사이드바를 토글로 닫으면 같은 방식으로 본문이 짜부라지는 잠재 버그**를 발견 — `main.content{grid-column:2}`(전역)로 같이 해결됨. Nick이 데스크톱에서 닫기 버튼을 안 써봐서 안 걸렸던 것.

### 부가 개선
- 모바일 사이드바 기본 상태를 뷰포트 폭 기준으로 분리(데스크톱=기본 열림, 모바일=기본 닫힘) — `sidebarVisible`을 메모리 단일 소스로 리팩터링(이전엔 localStorage를 매번 다시 읽어서 토글 버튼이 꼬일 여지가 있었음).
- 사이드바 링크 클릭 시 모바일에서 자동으로 닫히도록(`autoCloseSidebarOnMobileNav`) — 안 그러면 코스 상세로 이동해도 오버레이가 화면을 계속 가림.
- 반투명 백드롭 추가 + 탭하면 닫힘.
- 헤더도 좁은 화면에서 브랜드 타이틀이 두 줄로 깨지던 것 발견 → ellipsis 처리 + archive 링크 축소로 한 줄 고정.

### 검증 방법 전환 (중요)
- claude-in-chrome 확장이 이번에도 example.com조차 타임아웃 — 세션 내내 복구 안 됨.
- **jsdom은애초에 실제 레이아웃(box model/grid)을 계산 안 하므로 이런 기하학적 버그를 못 잡는다** — 지금까지의 jsdom 검증이 이 버그를 놓친 이유.
- 대신 로컬에 이미 설치된 **Chrome을 `--headless=new`로 직접 구동**(확장 프로그램 우회) + **puppeteer-core**(임시 설치, 검증 후 제거)로 CDP 붙여서 실제 `getBoundingClientRect`/`getComputedStyle`을 읽고 스크린샷까지 확보 — 모바일(390×844)·데스크톱(1280×900) 양쪽, 라이트/다크, 사이드바 열림/닫힘, 코스 상세 페이지까지 시각적으로 실제 확인.
- **이 방식이 이번 세션의 claude-in-chrome 환경 이슈에 대한 안정적 대안으로 확인됨** — 앞으로 시각 검증 필요 시 재사용 가치 있음.

### 다음 액션
1. Nick 폰에서 재확인.
2. 레슨 노트 정리 워크플로우 논의(보류 중이던 안건).
