import { animate, inView, scroll, stagger } from "motion";

/**
 * Tek merkezi animasyon modulu.
 *
 * Kural: bilesenler JS yazmaz, sadece data-* attribute koyar.
 * Kural: gizli baslangic durumu yalnizca `.motion-ready` sinifi altinda
 *        gecerlidir; bu sinifi Layout icindeki inline script ekler ve bu
 *        modul yuklenemezse failsafe onu geri kaldirir. JS yoksa sayfa
 *        eksiksiz gorunur.
 */

const root = document.documentElement;
const EASE = [0.16, 1, 0.3, 1] as const;

const prefersReduced = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if (prefersReduced) {
  root.classList.remove("motion-ready");
} else {
  root.dataset.motionInit = "1";
  try {
    boot();
  } catch {
    // boot patlarsa failsafe zaten devre disi kalirdi; gizli durumlari
    // burada kaldiriyoruz ki sayfa asla gorunmez kalmasin.
    root.classList.remove("motion-ready");
  }
}

function boot() {
  revealSingles();
  revealGroups();
  counters();
  meters();
  parallax();
  tilt();
  faqAccordion();
}

/** inView'i tek seferlik hale getirir. */
function once(
  el: Element,
  run: () => void,
  options?: Parameters<typeof inView>[2],
) {
  let stop: VoidFunction | undefined;
  stop = inView(
    el,
    () => {
      run();
      stop?.();
    },
    options,
  );
}

type Keyframes = Record<string, unknown>;

/**
 * Motion animasyon bitince inline `transform`/`filter` birakir; bu da
 * `.lift:hover` gibi CSS hover transformlarini ezer. Bitince temizliyoruz.
 * Cizgi/clip varyantlarinda son deger korunmali, onlara dokunmuyoruz.
 */
function settle(el: HTMLElement, variant: string) {
  el.style.opacity = "1";
  if (variant !== "clip" && !variant.startsWith("line")) {
    el.style.transform = "";
    el.style.filter = "";
  }
  el.style.willChange = "";
}

function keyframesFor(variant: string): Keyframes {
  switch (variant) {
    case "left":
      return { opacity: [0, 1], x: [-34, 0], filter: ["blur(6px)", "blur(0px)"] };
    case "right":
      return { opacity: [0, 1], x: [34, 0], filter: ["blur(6px)", "blur(0px)"] };
    case "scale":
      return { opacity: [0, 1], scale: [0.94, 1], y: [14, 0] };
    case "clip":
      return {
        opacity: [1, 1],
        clipPath: ["inset(0 100% 0 0)", "inset(0 0% 0 0)"],
      };
    case "line-x":
      return { opacity: [1, 1], scaleX: [0, 1] };
    case "line-y":
      return { opacity: [1, 1], scaleY: [0, 1] };
    case "blur":
      return { opacity: [0, 1], y: [18, 0], filter: ["blur(12px)", "blur(0px)"] };
    case "up":
    default:
      return { opacity: [0, 1], y: [26, 0], filter: ["blur(6px)", "blur(0px)"] };
  }
}

function revealSingles() {
  const nodes = root.querySelectorAll<HTMLElement>("[data-reveal]");
  nodes.forEach((el) => {
    const variant = el.dataset.reveal || "up";
    const delay = Number(el.dataset.revealDelay || 0) / 1000;
    const duration =
      variant === "clip" || variant.startsWith("line") ? 1.05 : 0.78;
    once(
      el,
      () => {
        animate(el, keyframesFor(variant), {
          duration,
          ease: EASE,
          delay: Number.isFinite(delay) ? delay : 0,
        })
          .finished.then(() => settle(el, variant))
          .catch(() => {});
      },
      { amount: 0.15, margin: "0px 0px -8% 0px" },
    );
  });
}

function revealGroups() {
  const groups = root.querySelectorAll<HTMLElement>("[data-reveal-group]");
  groups.forEach((group) => {
    // Yalnizca dogrudan cocuklar: CSS gating de `[data-reveal-group] > *`
    // seklinde, ikisi ayni kumeyi hedeflemek zorunda.
    const kids = (Array.from(group.children) as HTMLElement[]).filter(
      (node) => node instanceof HTMLElement,
    );

    if (!kids.length) return;

    const step = Number(group.dataset.revealStep || 80) / 1000;
    const delay = Number(group.dataset.revealDelay || 0) / 1000;
    const variant = group.dataset.revealVariant || "up";

    once(
      group,
      () => {
        animate(kids, keyframesFor(variant), {
          duration: 0.72,
          ease: EASE,
          delay: stagger(step, { startDelay: delay }),
        })
          .finished.then(() => {
            kids.forEach((kid) => settle(kid, variant));
          })
          .catch(() => {});
      },
      { amount: 0.12, margin: "0px 0px -6% 0px" },
    );
  });
}

function counters() {
  const nodes = root.querySelectorAll<HTMLElement>("[data-count]");
  nodes.forEach((el) => {
    const target = Number(el.dataset.count);
    if (!Number.isFinite(target)) return;

    const finalText = el.textContent ?? "";
    const prefix = el.dataset.countPrefix ?? "";
    const suffix = el.dataset.countSuffix ?? "";
    const format =
      el.dataset.countFormat === "tr"
        ? (n: number) => n.toLocaleString("tr-TR")
        : (n: number) => String(n);

    const paint = (n: number) => {
      el.textContent = prefix + format(n) + suffix;
    };

    paint(0);

    once(
      el,
      () => {
        animate(0, target, {
          duration: 1.5,
          ease: EASE,
          onUpdate: (latest: number) => paint(Math.round(latest)),
          onComplete: () => {
            el.textContent = finalText;
          },
        });
      },
      { amount: 0.4 },
    );
  });
}

function meters() {
  const nodes = root.querySelectorAll<HTMLElement>(".meter[data-meter]");
  nodes.forEach((el) => {
    const bar = el.querySelector<HTMLElement>("span");
    if (!bar) return;
    const delay = Number(el.dataset.meterDelay || 0) / 1000;
    once(
      el,
      () => {
        animate(
          bar,
          { scaleX: [0, 1] },
          {
            duration: 1.1,
            ease: EASE,
            delay: Number.isFinite(delay) ? delay : 0,
          },
        );
      },
      { amount: 0.5 },
    );
  });
}

function parallax() {
  const nodes = root.querySelectorAll<HTMLElement>("[data-parallax]");
  nodes.forEach((el) => {
    const distance = Number(el.dataset.parallax || 40);
    if (!Number.isFinite(distance) || distance === 0) return;
    scroll(
      animate(
        el,
        { y: [distance, -distance] },
        { ease: "linear", duration: 1 },
      ),
      { target: el, offset: ["start end", "end start"] },
    );
  });
}

function tilt() {
  if (!window.matchMedia("(pointer: fine)").matches) return;

  const nodes = root.querySelectorAll<HTMLElement>("[data-tilt]");
  nodes.forEach((el) => {
    const max = Number(el.dataset.tilt || 6);
    el.style.transformStyle = "preserve-3d";

    const reset = () => {
      animate(
        el,
        { rotateX: 0, rotateY: 0 },
        { type: "spring", stiffness: 160, damping: 22 },
      );
    };

    el.addEventListener("pointermove", (event) => {
      const rect = el.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      animate(
        el,
        { rotateX: -py * max, rotateY: px * max },
        { type: "spring", stiffness: 220, damping: 26 },
      );
    });

    el.addEventListener("pointerleave", reset);
    el.addEventListener("blur", reset);
  });
}

/** <details> akordeonunu yumusak acar/kapatir. */
function faqAccordion() {
  const items = root.querySelectorAll<HTMLDetailsElement>("details.faq-item");
  items.forEach((item) => {
    const body = item.querySelector<HTMLElement>(".faq-answer");
    const summary = item.querySelector<HTMLElement>("summary");
    if (!body || !summary) return;

    let busy = false;

    summary.addEventListener("click", (event) => {
      event.preventDefault();
      if (busy) return;
      busy = true;

      const open = item.open;

      if (!open) {
        item.open = true;
        const height = body.scrollHeight;
        body.style.overflow = "hidden";
        animate(
          body,
          { height: [0, height], opacity: [0, 1] },
          { duration: 0.42, ease: EASE },
        )
          .finished.catch(() => {})
          .finally(() => {
            body.style.height = "";
            body.style.overflow = "";
            busy = false;
          });
      } else {
        const height = body.scrollHeight;
        body.style.overflow = "hidden";
        animate(
          body,
          { height: [height, 0], opacity: [1, 0] },
          { duration: 0.32, ease: EASE },
        )
          .finished.catch(() => {})
          .finally(() => {
            item.open = false;
            body.style.height = "";
            body.style.opacity = "";
            body.style.overflow = "";
            busy = false;
          });
      }
    });
  });
}
