// Interações da landing. Sem dependências; tudo respeita o "reduzir movimento".

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// Topo em pílula: fica mais opaco depois de rolar
const topbar = document.querySelector("[data-topbar]");
const onScroll = () => topbar.classList.toggle("is-scrolled", scrollY > 24);
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Links do topo: no hover o texto rola pelas traduções
for (const link of $$("[data-roll]")) {
  const words = link.dataset.roll.split("|");
  link.setAttribute("aria-label", words[0]);
  link.textContent = "";
  for (const w of words) link.append(Object.assign(document.createElement("span"), { className: "roll__sizer", textContent: w }));
  const current = Object.assign(document.createElement("span"), { className: "roll__word roll__word--current", textContent: words[0] });
  const next = Object.assign(document.createElement("span"), { className: "roll__word roll__word--next", ariaHidden: "true" });
  link.append(current, next);

  let i = 0, timer;
  const roll = (to) => {
    i = to % words.length;
    next.textContent = words[i];
    link.classList.add("is-rolling");
    setTimeout(() => {
      link.classList.add("is-resetting");
      current.textContent = words[i];
      link.classList.remove("is-rolling");
      link.offsetWidth; // aplica o reset sem transição antes de religar
      link.classList.remove("is-resetting");
    }, calm ? 0 : 360);
  };
  link.addEventListener("mouseenter", () => { roll(i + 1); timer = setInterval(() => roll(i + 1), 900); });
  link.addEventListener("mouseleave", () => { clearInterval(timer); if (i) roll(0); });
}

// Blocos entram ao rolar, em cascata entre irmãos
const reveal = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    if (!isIntersecting) continue;
    const siblings = $$(":scope > .reveal", target.parentElement);
    target.style.transitionDelay = `${Math.max(0, siblings.indexOf(target)) * 90}ms`;
    target.classList.add("is-visible");
    reveal.unobserve(target);
  }
}, { threshold: 0.15 });
$$(".reveal").forEach((el) => reveal.observe(el));

// Chat do topo: a tutora "digita", o aluno escreve letra a letra
const chat = document.getElementById("hero-chat");
const steps = $$("[data-chat-step]", chat);
const replay = chat.querySelector("[data-chat-replay]");
const texts = steps.map((s) => s.textContent);

async function playChat() {
  replay.hidden = true;
  steps.forEach((s, i) => { s.classList.remove("is-visible"); if (s.dataset.chatStep === "learner") s.textContent = texts[i]; });
  for (const [i, step] of steps.entries()) {
    const kind = step.dataset.chatStep;
    if (kind === "tutor") {
      const dots = Object.assign(document.createElement("div"), { className: "typing", innerHTML: "<i></i><i></i><i></i>" });
      step.before(dots);
      await wait(900);
      dots.remove();
      step.classList.add("is-visible");
    } else if (kind === "learner") {
      step.textContent = "";
      step.classList.add("is-visible", "caret");
      for (const ch of texts[i]) { step.textContent += ch; await wait(38); }
      step.classList.remove("caret");
    } else {
      step.classList.add("is-visible");
      await wait(900);
    }
    await wait(500);
  }
  replay.hidden = false;
}

if (calm) steps.forEach((s) => s.classList.add("is-visible"));
else {
  const seen = new IntersectionObserver(([e]) => { if (e.isIntersecting) { seen.disconnect(); playChat(); } }, { threshold: 0.4 });
  seen.observe(chat);
  replay.addEventListener("click", playChat);
}

// Enfeites arrastáveis dentro da área do chat
const area = document.querySelector("[data-drag-area]");
const hint = area.querySelector(".hero__hint");
for (const toy of $$("[data-drag]", area)) {
  toy.addEventListener("dragstart", (e) => e.preventDefault());
  toy.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    toy.setPointerCapture(e.pointerId);
    toy.classList.add("is-dragging");
    const box = area.getBoundingClientRect(), r = toy.getBoundingClientRect(), pad = 40;
    const dx0 = parseFloat(toy.style.getPropertyValue("--dx")) || 0;
    const dy0 = parseFloat(toy.style.getPropertyValue("--dy")) || 0;
    const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
    const move = (m) => {
      const dx = clamp(m.clientX - e.clientX, box.left - pad - r.left, box.right + pad - r.right);
      const dy = clamp(m.clientY - e.clientY, box.top - pad - r.top, box.bottom + pad - r.bottom);
      toy.style.setProperty("--dx", `${dx0 + dx}px`);
      toy.style.setProperty("--dy", `${dy0 + dy}px`);
    };
    const up = () => {
      toy.classList.remove("is-dragging");
      toy.removeEventListener("pointermove", move);
      if (hint) hint.style.opacity = "0";
    };
    toy.addEventListener("pointermove", move);
    toy.addEventListener("pointerup", up, { once: true });
    toy.addEventListener("pointercancel", up, { once: true });
  });
}

// Cartões que inclinam com o mouse
if (!calm) for (const card of $$("[data-tilt]")) {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 10}deg`);
    card.style.setProperty("--rx", `${((e.clientY - r.top) / r.height - 0.5) * -10}deg`);
  });
  card.addEventListener("pointerleave", () => { card.style.removeProperty("--rx"); card.style.removeProperty("--ry"); });
}

// Flashcards viram no clique
$$("[data-flash]").forEach((f) => f.addEventListener("click", () => f.classList.toggle("is-flipped")));

// Escolha de idioma e nível
const picker = document.querySelector("[data-picker]");
const face = picker.querySelector("[data-picker-face]");
const result = picker.querySelector("[data-picker-text]");
const LEVELS = ["A1", "A2", "B1", "B2"];
const checked = (group) => group.querySelector('[aria-checked="true"]');
const flags = picker.querySelector(".picker__flags"), levels = picker.querySelector(".picker__levels");

function updatePicker() {
  const tutor = checked(flags), level = checked(levels).textContent;
  const next = LEVELS[LEVELS.indexOf(level) + 1];
  face.src = `assets/tutors/${tutor.dataset.face}.svg`;
  result.textContent = next ? `${tutor.dataset.tutor} te leva do ${level} ao ${next}.` : `${tutor.dataset.tutor} te deixa afiado no B2.`;
}
for (const group of [flags, levels]) {
  group.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    $$("button", group).forEach((b) => b.setAttribute("aria-checked", String(b === btn)));
    updatePicker();
  });
}

// Streak: marcar o dia de hoje
const streak = document.querySelector("[data-streak]");
const today = streak.querySelector("[data-streak-today]");
const count = streak.querySelector("[data-streak-count]");
today.addEventListener("click", () => {
  const done = today.classList.toggle("is-done");
  today.textContent = done ? "✓" : "";
  count.textContent = done ? "13" : "12";
  today.setAttribute("aria-label", done ? "Praticado hoje" : "Praticar hoje");
});

// Arte das margens: um parallax leve nas telas largas
const edges = $$(".edge");
if (!calm && edges.length) {
  let ticking = false;
  addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      for (const edge of edges) {
        const r = edge.parentElement.getBoundingClientRect();
        edge.style.setProperty("--parallax", `${(r.top + r.height / 2 - innerHeight / 2) * -0.15}px`);
      }
      ticking = false;
    });
  }, { passive: true });
}
