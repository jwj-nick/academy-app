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

## 다음 액션
1. Nick이 앱 직접 열어보고 톤/레이아웃/IA 피드백.
2. 피드백 반영 후 Phase 2(GitHub public repo 생성 + Pages 배포) 진행 여부 결정.
3. (선택) nonprofits URL 갭 후속 실사.
