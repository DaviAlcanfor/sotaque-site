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

// Blocos entram ao rolar e saem ao passar (as demos recomeçam quando voltam)
const reveal = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting, boundingClientRect } of entries) {
    if (isIntersecting) {
      const siblings = $$(":scope > .reveal", target.parentElement);
      target.style.transitionDelay = `${Math.max(0, siblings.indexOf(target)) * 90}ms`;
      target.classList.remove("is-above");
      target.classList.add("is-visible");
    } else {
      target.style.transitionDelay = "0ms";
      target.classList.remove("is-visible");
      target.classList.toggle("is-above", boundingClientRect.top < 0);
    }
  }
}, { threshold: 0.15 });
$$(".reveal").forEach((el) => reveal.observe(el));

// Chat do topo: a tutora "digita", o aluno escreve letra a letra
const chat = document.getElementById("hero-chat");
const steps = $$("[data-chat-step]", chat);
const replay = chat.querySelector("[data-chat-replay]");
const texts = steps.map((s) => s.textContent);
let run = 0;

async function playChat() {
  const me = ++run;
  replay.hidden = true;
  steps.forEach((s, i) => { s.className = s.className.replace(/\bis-(visible|typing|writing)\b/g, "").trim(); if (s.dataset.chatStep !== "fix") s.textContent = texts[i]; });
  for (const [i, step] of steps.entries()) {
    const kind = step.dataset.chatStep;
    if (kind === "tutor") {
      step.classList.add("is-visible", "is-typing");
      await wait(900);
      step.classList.remove("is-typing");
    } else if (kind === "learner") {
      const typed = document.createElement("span"), rest = Object.assign(document.createElement("span"), { className: "rest", textContent: texts[i] });
      step.textContent = "";
      step.append(typed, rest);
      step.classList.add("is-visible", "is-writing");
      for (const ch of texts[i]) { typed.textContent += ch; rest.textContent = rest.textContent.slice(1); await wait(38); }
      step.classList.remove("is-writing");
      step.textContent = texts[i];
    } else {
      step.classList.add("is-visible");
      await wait(900);
    }
    if (me !== run) return;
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
