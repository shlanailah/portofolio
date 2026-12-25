// Membuat elemen HTML. Teks selalu masuk lewat textContent, jadi aman untuk simbol seperti & dan <.
function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (key === "text") node.textContent = value;
    else node.setAttribute(key, value);
  }
  node.append(...children);
  return node;
}

function projectLink(project) {
  return el("a", {
    class: "project-link",
    href: project.url,
    target: "_blank",
    rel: "noopener",
    "aria-label": `See project: ${project.name}`,
    text: "See project →",
  });
}

/* ---------- Experience: kertas lipat ---------- */

function buildExperience(item, index) {
  const sheetId = `experience-${index + 1}`;

  const button = el(
    "button",
    { class: "exp-head", type: "button", "aria-expanded": "false", "aria-controls": sheetId },
    el(
      "span",
      { class: "exp-title" },
      el("span", { class: "exp-role", text: item.role }),
      el("span", { class: "exp-org", text: item.org })
    ),
    el("span", { class: "exp-period", text: item.period }),
    el("span", { class: "exp-icon", "aria-hidden": "true" })
  );

  const skills = el("ul", { class: "exp-skills" });
  item.skills.forEach((skill) => skills.append(el("li", { text: skill })));

  const folds = el(
    "div",
    { class: "exp-folds" },
    el("div", { class: "fold" }, el("p", { text: item.story })),
    el("div", { class: "fold" }, el("h4", { text: item.skillsLabel }), skills)
  );

  if (item.photo) {
    folds.classList.add("has-photo");
    folds.append(
      el(
        "figure",
        { class: "exp-photo" },
        el("img", { src: item.photo, alt: `${item.role} at ${item.org}`, loading: "lazy" }),
        el("figcaption", { text: item.org })
      )
    );
  }

  const sheet = el("div", { class: "exp-sheet", id: sheetId }, el("div", { class: "exp-clip" }, folds));

  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!open));
  });

  return el("li", { class: "exp" }, el("h3", {}, button), sheet);
}

const experienceList = document.querySelector("#experience-list");
EXPERIENCES.forEach((item, index) => experienceList.append(buildExperience(item, index)));

/* ---------- Projects: bingkai besar dan strip polaroid ---------- */

const frame = document.querySelector("#project-frame");
const details = document.querySelector("#project-details");
const film = document.querySelector("#project-film");
const dots = document.querySelector("#project-dots");
const status = document.querySelector("#project-status");
const total = PROJECTS.length;

const slides = PROJECTS.map((project, index) => {
  const image = el("img", { src: project.image, alt: `Preview of ${project.name}` });

  const detail = el(
    "article",
    { class: "detail" },
    el(
      "header",
      {},
      el("h3", { text: project.name }),
      el("p", { class: "detail-kind", text: project.kind })
    ),
    el("p", { class: "detail-text", text: project.description }),
    el("footer", {}, el("p", { class: "detail-tools", text: project.tools.join(" · ") }))
  );
  if (project.url) detail.querySelector("footer").append(projectLink(project));

  const pick = el(
    "button",
    { type: "button", class: "polaroid-pick" },
    el("img", { src: project.image, alt: "" }),
    el("span", { text: project.name })
  );
  const polaroid = el(
    "div",
    { class: "polaroid" },
    pick,
    project.url ? projectLink(project) : el("span", { class: "polaroid-kind", text: project.kind })
  );

  const dot = el("button", { type: "button", "aria-label": `Show ${project.name}` });

  pick.addEventListener("click", () => show(index));
  dot.addEventListener("click", () => show(index));

  frame.append(image);
  details.append(detail);
  film.append(polaroid);
  dots.append(dot);

  return { image, detail, polaroid, dot, offset: null };
});

let current = 0;

// Jarak terpendek dari proyek aktif, supaya strip berputar tanpa ujung.
function offsetFrom(index) {
  const forward = (index - current + total) % total;
  return forward > total / 2 ? forward - total : forward;
}

function show(index, announce = true) {
  current = (index + total) % total;

  slides.forEach((slide, i) => {
    const active = i === current;
    const offset = offsetFrom(i);
    // Polaroid yang pindah dari satu ujung ke ujung lain tidak perlu terlihat melintas.
    const wraps = slide.offset !== null && Math.abs(offset - slide.offset) > total / 2;

    slide.offset = offset;
    slide.image.classList.toggle("is-active", active);
    slide.image.toggleAttribute("aria-hidden", !active);
    slide.detail.classList.toggle("is-active", active);
    slide.polaroid.classList.toggle("is-active", active);
    slide.polaroid.classList.toggle("no-motion", wraps);
    slide.polaroid.style.setProperty("--offset", offset);
    slide.polaroid.inert = Math.abs(offset) > 1;
    if (active) slide.dot.setAttribute("aria-current", "true");
    else slide.dot.removeAttribute("aria-current");
  });

  if (announce) status.textContent = `${PROJECTS[current].name}, project ${current + 1} of ${total}`;
}

document.querySelector("#project-prev").addEventListener("click", () => show(current - 1));
document.querySelector("#project-next").addEventListener("click", () => show(current + 1));

// Geser dengan jari di HP.
let touchStart = null;
frame.addEventListener("touchstart", (event) => {
  touchStart = event.touches[0];
}, { passive: true });
frame.addEventListener("touchend", (event) => {
  if (!touchStart) return;
  const dx = event.changedTouches[0].clientX - touchStart.clientX;
  const dy = event.changedTouches[0].clientY - touchStart.clientY;
  touchStart = null;
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) show(current + (dx < 0 ? 1 : -1));
});

/* Strip polaroid: gulir dengan roda mouse, atau tarik dengan mouse dan jari. */

// Di layar lebar strip-nya tegak, di layar kecil mendatar. Batasnya sama dengan di style.css.
const horizontalFilm = window.matchMedia("(max-width: 1040px)");

let wheelTotal = 0;
let lastWheelStep = 0;

film.addEventListener("wheel", (event) => {
  if (event.ctrlKey) return; // zoom browser
  const useX = Math.abs(event.deltaX) > Math.abs(event.deltaY);
  if (horizontalFilm.matches && !useX) return;

  const delta = useX ? event.deltaX : event.deltaY;
  const direction = Math.sign(delta);
  const next = current + direction;
  const justMoved = event.timeStamp - lastWheelStep < 450;

  // Di proyek pertama dan terakhir, gulirannya diteruskan ke halaman.
  if ((next < 0 || next >= total) && !justMoved) return;

  event.preventDefault();
  if (event.timeStamp - lastWheelStep < 250) return;
  if (Math.sign(wheelTotal) !== direction) wheelTotal = 0;
  wheelTotal += event.deltaMode === 0 ? delta : delta * 40;

  if (Math.abs(wheelTotal) >= 40 && next >= 0 && next < total) {
    wheelTotal = 0;
    lastWheelStep = event.timeStamp;
    show(next);
  }
}, { passive: false });

let drag = null;
let dragged = false;

film.addEventListener("pointerdown", (event) => {
  if (event.button !== 0) return;
  const step = parseFloat(getComputedStyle(slides[0].polaroid).getPropertyValue("--step"));
  drag = { id: event.pointerId, x: event.clientX, y: event.clientY, step, distance: 0 };
  dragged = false;
});

film.addEventListener("pointermove", (event) => {
  if (!drag || event.pointerId !== drag.id) return;
  const distance = horizontalFilm.matches ? event.clientX - drag.x : event.clientY - drag.y;

  if (!dragged) {
    if (Math.abs(distance) < 8) return;
    dragged = true;
    film.setPointerCapture(event.pointerId);
    film.classList.add("is-dragging");
  }
  const limit = drag.step * 2;
  drag.distance = Math.max(-limit, Math.min(limit, distance));
  film.style.setProperty("--drag", `${drag.distance}px`);
});

function endDrag(event) {
  if (!drag || event.pointerId !== drag.id) return;
  const moved = drag.distance / drag.step;
  drag = null;
  if (!dragged) return;

  film.classList.remove("is-dragging");
  film.style.removeProperty("--drag");
  // Tarikan seperempat polaroid sudah cukup untuk pindah.
  const steps = Math.sign(moved) * Math.floor(Math.abs(moved) + 0.75);
  if (steps !== 0) show(current - steps);
}

film.addEventListener("pointerup", endDrag);
film.addEventListener("pointercancel", endDrag);
film.addEventListener("dragstart", (event) => event.preventDefault());

// Melepas tarikan di atas polaroid atau link tidak dihitung sebagai klik.
film.addEventListener("click", (event) => {
  if (!dragged) return;
  dragged = false;
  event.preventDefault();
  event.stopPropagation();
}, true);

show(0, false);
