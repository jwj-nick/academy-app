/**
 * app.js — 학습 지도 앱 (vanilla JS, 빌드 없음)
 * 라우팅(해시): '#/' 대시보드, '#/collection/<id>' 컬렉션 개요, '#/course/<id>' 코스 상세, '#/archive' 옛 자료.
 * 진도는 레슨 단위로 추적(localStorage) — 콘텐츠(notes)와는 분리된 방문자-로컬 상태.
 */

const LESSON_KEY = "academy-app-lessons-v1";
const THEME_KEY = "academy-app-theme-v1";
const SIDEBAR_KEY = "academy-app-sidebar-v1";
const TYPE_LABEL = { tutorial: "튜토리얼", "use-case": "유스케이스" };

const app = document.getElementById("app");
const sidebarEl = document.getElementById("sidebar");
const layoutEl = document.querySelector(".layout");
const archiveNavLink = document.getElementById("archive-nav-link");

/* ---------- lesson progress storage: { [courseId]: { [slug]: true } } ---------- */
function loadLessonProgress() {
  try { return JSON.parse(localStorage.getItem(LESSON_KEY)) || {}; }
  catch (e) { return {}; }
}
function saveLessonProgress(data) {
  try { localStorage.setItem(LESSON_KEY, JSON.stringify(data)); }
  catch (e) { /* 로컬 저장 불가(프라이빗 창 등) — 세션 동안만 메모리 유지, 조용히 무시 */ }
}
function isLessonDone(courseId, slug) {
  const p = loadLessonProgress();
  return !!(p[courseId] && p[courseId][slug]);
}
function toggleLesson(courseId, slug) {
  const p = loadLessonProgress();
  if (!p[courseId]) p[courseId] = {};
  p[courseId][slug] = !p[courseId][slug];
  saveLessonProgress(p);
}
function courseProgress(courseId) {
  const lessons = LESSONS[courseId] || [];
  const total = lessons.length;
  if (total === 0) return { done: 0, total: 0 };
  const p = loadLessonProgress()[courseId] || {};
  const done = lessons.filter((l) => p[l.slug]).length;
  return { done, total };
}
function courseStatus(courseId) {
  const { done, total } = courseProgress(courseId);
  if (total === 0 || done === 0) return "not-started";
  if (done === total) return "done";
  return "in-progress";
}

/* ---------- 스터디 커리큘럼 (회차) ---------- */
function sessionProgress(session) {
  if (session.lessonSlugs) {
    const p = loadLessonProgress()[session.courseId] || {};
    const done = session.lessonSlugs.filter((slug) => p[slug]).length;
    return { done, total: session.lessonSlugs.length };
  }
  return courseProgress(session.courseId);
}
function sessionStatus(session) {
  const { done, total } = sessionProgress(session);
  if (total === 0 || done === 0) return "not-started";
  if (done === total) return "done";
  return "in-progress";
}
// "지금 여기" = 순서상 가장 앞선, 아직 다 안 끝난 회차. 전부 끝났으면 null.
function currentSessionNumber() {
  const next = CURRICULUM.find((s) => sessionStatus(s) !== "done");
  return next ? next.session : null;
}

/* ---------- theme ---------- */
function initTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved) document.documentElement.setAttribute("data-theme", saved);
}
function toggleTheme() {
  const cur = document.documentElement.getAttribute("data-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const curEffective = cur || (prefersDark ? "dark" : "light");
  const next = curEffective === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
}
document.getElementById("theme-toggle").addEventListener("click", toggleTheme);
initTheme();

/* ---------- sidebar visibility ----------
 * 단일 소스: 메모리 변수 sidebarVisible. localStorage는 "명시적으로 저장된 선호"만 담고,
 * 모바일 자동 닫힘 같은 일시적 변경은 저장하지 않는다(토글 버튼 동작이 꼬이는 걸 방지).
 */
function isMobile() { return window.innerWidth <= 860; }

let sidebarVisible = (() => {
  const saved = localStorage.getItem(SIDEBAR_KEY);
  if (saved === "closed") return false;
  if (saved === "open") return true;
  return !isMobile(); // 저장된 선호 없음 → 데스크톱 기본 열림, 모바일 기본 닫힘
})();

function applySidebarVisibility(visible) {
  layoutEl.classList.toggle("sidebar-collapsed", !visible);
  layoutEl.classList.toggle("sidebar-open", visible);
}
function setSidebarVisible(visible, persist) {
  sidebarVisible = visible;
  applySidebarVisibility(visible);
  if (persist) {
    try { localStorage.setItem(SIDEBAR_KEY, visible ? "open" : "closed"); } catch (e) {}
  }
}
function toggleSidebar() { setSidebarVisible(!sidebarVisible, true); }
function autoCloseSidebarOnMobileNav() {
  if (isMobile() && sidebarVisible) setSidebarVisible(false, false);
}

document.getElementById("sidebar-toggle").addEventListener("click", toggleSidebar);
document.getElementById("sidebar-backdrop").addEventListener("click", () => setSidebarVisible(false, true));
applySidebarVisibility(sidebarVisible);

/* ---------- helpers ---------- */
function fullUrl(path) { return ACADEMY_BASE + path; }
function courseById(id) { return COURSES.find((c) => c.id === id); }
function collectionById(id) { return COLLECTIONS.find((c) => c.id === id); }
function coursesInCollection(collId) { return COURSES.filter((c) => c.collections.includes(collId)); }
function el(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* ---------- progress ring (SVG) ---------- */
function ringSVG(pct, size = 64, stroke = 6) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - pct / 100);
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" class="ring-svg">
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-track" stroke-width="${stroke}" fill="none" />
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-fill" data-full="${pct >= 100}"
        stroke-width="${stroke}" fill="none" stroke-dasharray="${c}" stroke-dashoffset="${offset}"
        transform="rotate(-90 ${size / 2} ${size / 2})" />
    </svg>
  `;
}

/* ---------- celebration on course completion ---------- */
function celebrateCourseComplete(title) {
  const wrap = document.createElement("div");
  wrap.className = "celebrate-wrap";
  const dots = Array.from({ length: 14 }, (_, i) => `<span style="--i:${i}"></span>`).join("");
  wrap.innerHTML = `
    <div class="celebrate-toast">🎉 코스 완료 — ${esc(title)}</div>
    <div class="confetti">${dots}</div>
  `;
  document.body.appendChild(wrap);
  setTimeout(() => wrap.remove(), 3600);
}

/* ---------- sidebar ---------- */
function renderSidebar(route) {
  sidebarEl.innerHTML = "";
  const home = el(`<a href="#/" class="side-overview-link" style="padding-left:10px;font-size:0.82rem;font-weight:600;display:block;margin-bottom:8px;">🏠 전체 개요</a>`);
  sidebarEl.appendChild(home);

  COLLECTIONS.forEach((coll) => {
    const courses = coursesInCollection(coll.id);
    const isActiveColl = route.type === "collection" && route.id === coll.id;
    const details = el(`
      <details class="side-collection" open>
        <summary>${esc(coll.name)}</summary>
        <a class="side-overview-link" href="#/collection/${coll.id}">컬렉션 개요 →</a>
        <ul class="side-course-list"></ul>
      </details>
    `);
    if (isActiveColl) details.querySelector("summary").style.color = "var(--accent)";
    const ul = details.querySelector(".side-course-list");
    courses.forEach((course) => {
      const status = courseStatus(course.id);
      const { done, total } = courseProgress(course.id);
      const isActiveCourse = route.type === "course" && route.id === course.id;
      const li = el(`
        <li><a href="#/course/${course.id}" class="side-course-link ${isActiveCourse ? "active" : ""}">
          <span class="side-status-dot" data-status="${status}"></span>
          <span class="side-course-title">${course.priority ? "★ " : ""}${esc(course.title)}</span>
          <span class="side-fraction">${total ? done + "/" + total : ""}</span>
        </a></li>
      `);
      ul.appendChild(li);
    });
    sidebarEl.appendChild(details);
  });

  archiveNavLink.classList.toggle("active", route.type === "archive");
}

/* ---------- render: dashboard ---------- */
function renderDashboard() {
  let totalDone = 0, totalLessons = 0, inProgressCourses = [], doneCourses = 0;
  COURSES.forEach((c) => {
    const { done, total } = courseProgress(c.id);
    totalDone += done;
    totalLessons += total;
    const status = courseStatus(c.id);
    if (status === "in-progress") inProgressCourses.push({ course: c, done, total });
    if (status === "done") doneCourses++;
  });
  const pct = totalLessons ? Math.round((totalDone / totalLessons) * 100) : 0;

  const wrap = el(`
    <div>
      <h2>학습 지도</h2>
      <div class="dash-stats">
        <div class="stat-card">
          <div class="num">${totalDone} / ${totalLessons}</div>
          <div class="label">전체 레슨 진도 (${pct}%)</div>
          <div class="progress-bar-outer"><div class="progress-bar-inner" style="width:${pct}%"></div></div>
        </div>
        <div class="stat-card">
          <div class="num">${inProgressCourses.length}</div>
          <div class="label">진행중인 코스</div>
        </div>
        <div class="stat-card">
          <div class="num">${doneCourses}</div>
          <div class="label">완료한 코스</div>
        </div>
      </div>

      <h3 class="section-title">📚 스터디 커리큘럼</h3>
      <p class="curriculum-intro">격주 30분 싱크 — 각자 회차 분량 듣고 와서 발표자 로테이션 + 전원 라운드로 나누기.</p>
      <div class="curriculum-list"></div>

      <h3 class="section-title">컬렉션별 진도</h3>
      <div class="ring-grid"></div>

      <h3 class="section-title">지금 진행중</h3>
      <div class="in-progress-wrap"></div>

      <h3 class="section-title">★ Nick 관심 코스 (시작 전)</h3>
      <div class="priority-grid"></div>
    </div>
  `);

  const curNum = currentSessionNumber();
  const curList = wrap.querySelector(".curriculum-list");
  CURRICULUM.forEach((session) => {
    const course = courseById(session.courseId);
    if (!course) return; // 알 수 없는 courseId 방어
    const { done, total } = sessionProgress(session);
    const status = sessionStatus(session);
    const isCurrent = session.session === curNum;
    const pct = total ? Math.round((done / total) * 100) : 0;
    curList.appendChild(el(`
      <a class="cur-row ${isCurrent ? "is-current" : ""} status-${status}" href="#/course/${course.id}">
        <span class="cur-num">${session.session}</span>
        <span class="cur-main">
          <span class="cur-title">
            ${course.priority ? '<span class="star">★</span> ' : ""}${esc(course.title)}${session.label ? ` <span class="cur-label">— ${esc(session.label)}</span>` : ""}
            ${isCurrent ? '<span class="cur-badge">▶ 지금 여기</span>' : ""}
          </span>
          ${session.note ? `<span class="cur-note">${esc(session.note)}</span>` : ""}
          <span class="cur-progress-outer"><span class="cur-progress-inner" style="width:${pct}%"></span></span>
        </span>
        <span class="cur-frac">${done}/${total}</span>
      </a>
    `));
  });
  if (curNum === null) {
    curList.appendChild(el(`<div class="empty-state">🎉 커리큘럼 전체 회차를 완주했습니다!</div>`));
  }

  const ringGrid = wrap.querySelector(".ring-grid");
  COLLECTIONS.forEach((coll) => {
    let cDone = 0, cTotal = 0;
    coursesInCollection(coll.id).forEach((c) => {
      const { done, total } = courseProgress(c.id);
      cDone += done;
      cTotal += total;
    });
    const cPct = cTotal ? Math.round((cDone / cTotal) * 100) : 0;
    ringGrid.appendChild(el(`
      <a class="ring-card" href="#/collection/${coll.id}">
        <span class="ring-wrap">
          ${ringSVG(cPct)}
          <span class="ring-pct-label">${cPct}%</span>
        </span>
        <span class="ring-name">${esc(coll.name)}</span>
        <span class="ring-frac">${cDone}/${cTotal}</span>
      </a>
    `));
  });

  const ipWrap = wrap.querySelector(".in-progress-wrap");
  if (inProgressCourses.length === 0) {
    ipWrap.appendChild(el(`<div class="empty-state">진행중인 코스가 없습니다. 아래 관심 코스 중 하나를 시작해보세요.</div>`));
  } else {
    const list = el(`<div class="in-progress-list"></div>`);
    inProgressCourses.forEach(({ course, done, total }) => {
      list.appendChild(el(`
        <a class="ip-row" href="#/course/${course.id}" style="text-decoration:none;color:inherit;">
          <span class="side-status-dot" data-status="in-progress"></span>
          <span class="ip-title">${esc(course.title)}</span>
          <span class="ip-frac">${done}/${total} · 이어서 보기 →</span>
        </a>
      `));
    });
    ipWrap.appendChild(list);
  }

  const grid = wrap.querySelector(".priority-grid");
  const suggestions = COURSES.filter((c) => c.priority && courseStatus(c.id) === "not-started");
  if (suggestions.length === 0) {
    grid.appendChild(el(`<div class="empty-state">관심 코스를 전부 시작했습니다 🎉</div>`));
  } else {
    suggestions.forEach((c) => {
      grid.appendChild(el(`
        <a class="pg-card" href="#/course/${c.id}" style="text-decoration:none;color:inherit;">
          <span class="pg-title">${esc(c.title)}</span>
          <span class="pg-meta">${(LESSONS[c.id] || []).length || c.lessons}레슨 · ${esc(c.duration || "")}</span>
        </a>
      `));
    });
  }

  app.innerHTML = "";
  app.appendChild(wrap);
}

/* ---------- render: collection overview ---------- */
function renderCollection(id) {
  const coll = collectionById(id);
  if (!coll) {
    app.innerHTML = `<p>컬렉션을 찾을 수 없습니다. <a href="#/">← 전체 개요로</a></p>`;
    return;
  }
  const courses = coursesInCollection(id);
  const resources = RESOURCES[id] || [];

  const wrap = el(`
    <div>
      <a class="detail-back" href="#/">← 전체 개요로</a>
      <div class="coll-header">
        <h2>${esc(coll.name)}</h2>
        <p>${esc(coll.desc)}</p>
      </div>
      <div class="course-card-list"></div>
    </div>
  `);

  const list = wrap.querySelector(".course-card-list");
  courses.forEach((course) => {
    const status = courseStatus(course.id);
    const { done, total } = courseProgress(course.id);
    list.appendChild(el(`
      <div class="course-row">
        <span class="status-dot-lg" data-status="${status}"></span>
        <div class="course-main">
          <div class="course-title">
            ${course.priority ? '<span class="star" title="Nick 관심 코스">★</span>' : ""}
            <a href="#/course/${course.id}">${esc(course.title)}</a>
          </div>
          <div class="course-meta">
            ${total || course.lessons}레슨${course.quizzes ? " · 퀴즈 " + course.quizzes : ""}${course.duration ? " · " + course.duration : ""}
          </div>
        </div>
        <div class="course-links">
          <span class="frac-badge">${total ? done + "/" + total : ""}</span>
          <a href="${fullUrl(course.url)}" target="_blank" rel="noopener">Academy ↗</a>
        </div>
      </div>
    `));
  });

  if (resources.length) {
    const details = el(`
      <details class="resources">
        <summary>튜토리얼 · 유스케이스 (${resources.length})</summary>
        <ul class="resource-list"></ul>
      </details>
    `);
    const ul = details.querySelector(".resource-list");
    resources.forEach((r) => {
      ul.appendChild(el(`
        <li class="resource-item">
          <span><span class="resource-type">${TYPE_LABEL[r.type] || r.type}</span>
            <a href="${fullUrl(r.url)}" target="_blank" rel="noopener">${esc(r.title)}</a></span>
          <span class="resource-duration">${esc(r.duration || "")}</span>
        </li>
      `));
    });
    wrap.appendChild(details);
  }

  app.innerHTML = "";
  app.appendChild(wrap);
}

/* ---------- render: course detail ---------- */
function renderCourseDetail(id) {
  const course = courseById(id);
  if (!course) {
    app.innerHTML = `<p>코스를 찾을 수 없습니다. <a href="#/">← 전체 개요로</a></p>`;
    return;
  }
  const lessons = LESSONS[course.id] || [];
  const { done, total } = courseProgress(course.id);
  const status = courseStatus(course.id);
  const collNames = course.collections.map((cid) => (collectionById(cid) || {}).name || cid);

  const wrap = el(`
    <div>
      <a class="detail-back" href="#/">← 전체 개요로</a>
      <div class="detail-card">
        <h2>${course.priority ? '<span class="star">★</span> ' : ""}${esc(course.title)}</h2>
        ${course.desc ? `<p>${esc(course.desc)}</p>` : ""}
        <div class="detail-tags">
          ${collNames.map((n) => `<span class="tag">${esc(n)}</span>`).join("")}
          ${course.quizzes ? `<span class="tag">퀴즈 ${course.quizzes}</span>` : ""}
          ${course.duration ? `<span class="tag">${esc(course.duration)}</span>` : ""}
        </div>

        <div class="detail-progress-row">
          <span class="side-status-dot" data-status="${status}"></span>
          <span class="frac">${done} / ${total || course.lessons} 레슨 완료</span>
          <div class="progress-bar-outer" style="flex:1;max-width:220px;">
            <div class="progress-bar-inner" style="width:${total ? Math.round((done / total) * 100) : 0}%"></div>
          </div>
        </div>

        <div class="detail-actions">
          <a class="btn" href="${fullUrl(course.url)}" target="_blank" rel="noopener">Academy에서 이 코스 열기 ↗</a>
        </div>

        <h3>레슨</h3>
        <ul class="lesson-list"></ul>

        <div class="notes-block">
          <h3>핵심 내용</h3>
          <div class="notes-body"></div>
        </div>
      </div>
    </div>
  `);

  const lessonList = wrap.querySelector(".lesson-list");
  if (lessons.length === 0) {
    lessonList.appendChild(el(`<li class="lesson-row"><span class="lesson-title">레슨 목록 없음 — Academy에서 직접 확인하세요.</span></li>`));
  } else {
    lessons.forEach((lesson, i) => {
      const doneFlag = isLessonDone(course.id, lesson.slug);
      const row = el(`
        <li class="lesson-row">
          <input type="checkbox" class="lesson-checkbox" ${doneFlag ? "checked" : ""} />
          <span class="lesson-index">${i + 1}.</span>
          <span class="lesson-title ${doneFlag ? "is-done" : ""}">${esc(lesson.title)}</span>
          <a class="lesson-open-link" href="${fullUrl(course.url + "/" + lesson.slug)}" target="_blank" rel="noopener">열기 ↗</a>
        </li>
      `);
      row.querySelector(".lesson-checkbox").addEventListener("change", (e) => {
        const checkbox = e.target;
        const wasDone = courseStatus(course.id) === "done";
        const justChecked = checkbox.checked;
        if (justChecked) checkbox.classList.add("just-checked");
        // 체크 애니메이션이 눈에 보일 짧은 텀을 준 뒤 실제 상태 갱신 + 재렌더
        setTimeout(() => {
          toggleLesson(course.id, lesson.slug);
          const nowDone = courseStatus(course.id) === "done";
          renderRoute();
          if (!wasDone && nowDone) celebrateCourseComplete(course.title);
        }, justChecked ? 260 : 0);
      });
      lessonList.appendChild(row);
    });
  }

  const notesBody = wrap.querySelector(".notes-body");
  if (!course.notes || course.notes.length === 0) {
    notesBody.appendChild(el(`
      <div class="notes-empty">
        아직 학습 전입니다 — 이 코스를 실제로 들으면서 레슨별 핵심 내용이 하나씩 채워집니다.
      </div>
    `));
  } else {
    course.notes.forEach((n) => {
      notesBody.appendChild(el(`
        <div class="note-item">
          <h4>${esc(n.lessonTitle || "")}</h4>
          <p>${esc(n.summary || "")}</p>
        </div>
      `));
    });
  }

  app.innerHTML = "";
  app.appendChild(wrap);
}

/* ---------- render: archive tab (옛 자료, 그대로 iframe 임베드) ---------- */
function renderArchive() {
  app.innerHTML = `
    <div class="archive-wrap">
      <p class="archive-note">
        예전 <strong>anthropic_skilljar_study</strong> 앱(Skilljar 13코스 기준)을 그대로 옮겨왔습니다.
        새 학습 지도와는 별도로, 참고용으로만 둡니다.
        임베드가 안 보이면 <a href="${OLD_APP_URL}" target="_blank" rel="noopener">새 탭에서 열기</a>를 눌러주세요.
      </p>
      <div class="archive-frame-wrap">
        <iframe class="archive-frame" src="${OLD_APP_URL}" title="옛 anthropic_skilljar_study 앱" loading="lazy"></iframe>
      </div>
    </div>
  `;
}

/* ---------- router ---------- */
function parseRoute() {
  const hash = location.hash || "#/";
  const courseMatch = hash.match(/^#\/course\/(.+)$/);
  const collMatch = hash.match(/^#\/collection\/(.+)$/);
  if (hash === "#/archive") return { type: "archive" };
  if (courseMatch) return { type: "course", id: decodeURIComponent(courseMatch[1]) };
  if (collMatch) return { type: "collection", id: decodeURIComponent(collMatch[1]) };
  return { type: "dashboard" };
}

function renderRoute() {
  const route = parseRoute();
  renderSidebar(route);

  if (route.type === "archive") renderArchive();
  else if (route.type === "course") renderCourseDetail(route.id);
  else if (route.type === "collection") renderCollection(route.id);
  else renderDashboard();

  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", () => {
  autoCloseSidebarOnMobileNav();
  renderRoute();
});
renderRoute();
