// Animações da landing: chat do topo se montando e blocos entrando ao rolar.
// Com "reduzir movimento" ligado no aparelho, nada disso roda e tudo aparece de uma vez.

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const TYPING_MS = 900;
const PAUSE_MS = 700;

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function typingBubble() {
  const bubble = document.createElement("div");
  bubble.className = "typing";
  bubble.setAttribute("aria-hidden", "true");
  bubble.innerHTML = "<i></i><i></i><i></i>";
  return bubble;
}

async function playHeroChat(chat) {
  for (const step of chat.querySelectorAll("[data-chat-step]")) {
    if (step.dataset.chatStep === "tutor") {
      const bubble = typingBubble();
      step.before(bubble);
      await wait(TYPING_MS);
      bubble.remove();
    }

    step.classList.add("is-visible");
    await wait(PAUSE_MS);
  }
}

function revealOnScroll(elements) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.15 });

  for (const element of elements) {
    // Irmãos entram em cascata (cards lado a lado não aparecem todos juntos).
    const index = [...element.parentElement.children].indexOf(element);
    element.style.transitionDelay = `${Math.min(index, 5) * 80}ms`;
    observer.observe(element);
  }
}

if (!reducedMotion) {
  const chat = document.getElementById("hero-chat");
  if (chat) playHeroChat(chat);

  revealOnScroll(document.querySelectorAll(".reveal"));
}
