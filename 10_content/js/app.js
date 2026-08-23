/**
 * app.js — 학습 지도 앱 (vanilla JS, 빌드 없음)
 * 라우팅: 해시 기반. '#/' 학습지도, '#/course/<id>' 코스 상세, '#/archive' 옛 자료.
 * 진도 상태(status)는 localStorage에만 저장 — 방문자별 로컬 상태, 콘텐츠(notes)와는 분리.
 */

const PROGRESS_KEY = "academy-app-progress-v1";
const THEME_KEY = "academy-app-theme-v1";
const STATUS_CYCLE = ["not-started", "in-progress", "done"];
const STATUS_LABEL = { "not-started": "시작 전", "in-progress": "진행중", done: "완료" };
const STATUS_ICON = { "not-started": "", "in-progress": "●", done: "✓" };
const TYPE_LABEL = { tutorial: "튜토리얼", "use-case": "유스케이스" };

const app = document.getElementById("app");
const tabsEl = document.getElementById("tabs");

/* ---------- progress storage ---------- */
function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {};
  } catch (e) {
    return {};
  }
}
function saveProgress(p) {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(p));
  } catch (e) {
    /* localStorage 접근 불가(프라이빗 창 등) — 조용히 무시, 진도는 세션 동안만 메모리에 유지 */
  }
}
function getStatus(courseId) {
  return loadProgress()[courseId] || "not-started";
}
function setStatus(courseId, status) {
  const p = loadProgress();
  p[courseId] = status;
  saveProgress(p);
}
function nextStatus(status) {
  const i = STATUS_CYCLE.indexOf(status);
  return STATUS_CYCLE[(i + 1) % STATUS_CYCLE.length];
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

/* ---------- helpers ---------- */
function fullUrl(path) {
  return ACADEMY_BASE + path;
}
function courseById(id) {
  return COURSES.find((c) => c.id === id);
}
function coursesInCollection(collId) {
  return COURSES.filter((c) => c.collections.includes(collId));
}
function el(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* ---------- render: map view ---------- */
function renderMap() {
  const wrap = document.createElement("div");

  COLLECTIONS.forEach((coll) => {
    const courses = coursesInCollection(coll.id);
    const resources = RESOURCES[coll.id] || [];

    const section = el(`
      <section class="collection">
        <div class="collection-head">
          <h2>${esc(coll.name)}</h2>
          <p>${esc(coll.desc)}</p>
        </div>
        <div class="course-list"></div>
      </section>
    `);

    const list = section.querySelector(".course-list");
    courses.forEach((course) => {
      const status = getStatus(course.id);
      const row = el(`
        <div class="course-row">
          <button class="status-btn" data-status="${status}" data-course="${course.id}"
            title="진도: ${STATUS_LABEL[status]} (클릭해서 변경)">${STATUS_ICON[status]}</button>
          <div class="course-main">
            <div class="course-title">
              ${course.priority ? '<span class="star" title="Nick 관심 코스">★</span>' : ""}
              <a href="#/course/${course.id}">${esc(course.title)}</a>
            </div>
            <div class="course-meta">
              ${course.lessons ? course.lessons + "레슨" : ""}${course.quizzes ? " · 퀴즈 " + course.quizzes : ""}${course.duration ? " · " + course.duration : ""}
            </div>
          </div>
          <div class="course-links">
            <a href="${fullUrl(course.url)}" target="_blank" rel="noopener">Academy에서 열기 ↗</a>
          </div>
        </div>
      `);
      row.querySelector(".status-btn").addEventListener("click", (e) => {
        e.preventDefault();
        const next = nextStatus(getStatus(course.id));
        setStatus(course.id, next);
        renderRoute(); // re-render to reflect new state
      });
      list.appendChild(row);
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
      section.appendChild(details);
    }

    wrap.appendChild(section);
  });

  app.innerHTML = "";
  app.appendChild(wrap);
}

/* ---------- render: course detail ---------- */
function renderCourseDetail(id) {
  const course = courseById(id);
  if (!course) {
    app.innerHTML = `<p>코스를 찾을 수 없습니다. <a href="#/">← 학습 지도로</a></p>`;
    return;
  }
  const status = getStatus(course.id);
  const collNames = course.collections.map((cid) => {
    const c = COLLECTIONS.find((x) => x.id === cid);
    return c ? c.name : cid;
  });

  const wrap = el(`
    <div>
      <a class="detail-back" href="#/">← 학습 지도로</a>
      <div class="detail-card">
        <h2>${course.priority ? '<span class="star">★</span> ' : ""}${esc(course.title)}</h2>
        ${course.desc ? `<p>${esc(course.desc)}</p>` : ""}
        <div class="detail-tags">
          ${collNames.map((n) => `<span class="tag">${esc(n)}</span>`).join("")}
          ${course.lessons ? `<span class="tag">${course.lessons}레슨</span>` : ""}
          ${course.quizzes ? `<span class="tag">퀴즈 ${course.quizzes}</span>` : ""}
          ${course.duration ? `<span class="tag">${esc(course.duration)}</span>` : ""}
        </div>

        <div class="detail-status-row">
          <label for="status-select">진도:</label>
          <select id="status-select" class="status-select">
            ${STATUS_CYCLE.map((s) => `<option value="${s}" ${s === status ? "selected" : ""}>${STATUS_LABEL[s]}</option>`).join("")}
          </select>
        </div>

        <div class="detail-actions">
          <a class="btn" href="${fullUrl(course.url)}" target="_blank" rel="noopener">Academy에서 이 코스 열기 ↗</a>
        </div>

        <div class="notes-block">
          <h3>핵심 내용</h3>
          <div class="notes-body"></div>
        </div>
      </div>
    </div>
  `);

  wrap.querySelector("#status-select").addEventListener("change", (e) => {
    setStatus(course.id, e.target.value);
    renderRoute();
  });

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
function updateActiveTab(tab) {
  tabsEl.querySelectorAll("a").forEach((a) => {
    a.classList.toggle("active", a.dataset.tab === tab);
  });
}

function renderRoute() {
  const hash = location.hash || "#/";
  const courseMatch = hash.match(/^#\/course\/(.+)$/);

  if (hash === "#/archive") {
    updateActiveTab("archive");
    renderArchive();
  } else if (courseMatch) {
    updateActiveTab("map");
    renderCourseDetail(decodeURIComponent(courseMatch[1]));
  } else {
    updateActiveTab("map");
    renderMap();
  }
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", renderRoute);
renderRoute();
