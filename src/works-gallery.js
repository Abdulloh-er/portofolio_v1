import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function initWorksGallery() {
  const section = document.querySelector("#works");
  if (!section) return () => {};

  const pin = section.querySelector(".works-pin");
  const viewport = section.querySelector(".projects-viewport");
  const track = section.querySelector(".projects");
  const cards = [...section.querySelectorAll(".project")];
  const progress = section.querySelector(".works-progress");
  const progressFill = section.querySelector(".works-progress-fill");
  const currentLabel = section.querySelector(".works-current");
  const media = gsap.matchMedia(section);

  media.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
    section.classList.add("is-horizontal-ready");

    let activeIndex = -1;
    const updateProgress = (self) => {
      const percentage = Math.round(self.progress * 100);
      const nextIndex = Math.min(cards.length - 1, Math.floor(self.progress * cards.length));

      gsap.set(progressFill, { scaleX: self.progress });
      progress.setAttribute("aria-valuenow", String(percentage));

      if (nextIndex !== activeIndex) {
        activeIndex = nextIndex;
        currentLabel.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(cards.length).padStart(2, "0")}`;
        cards.forEach((card, index) => card.classList.toggle("is-active", index === activeIndex));
      }
    };

    const horizontalDistance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

    const tween = gsap.to(track, {
      x: () => -horizontalDistance(),
      ease: "none",
      scrollTrigger: {
        trigger: pin,
        start: "top top",
        end: () => `+=${horizontalDistance()}`,
        pin: true,
        scrub: 0.8,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: updateProgress,
        onRefresh: updateProgress,
      },
    });

    updateProgress(tween.scrollTrigger);

    return () => {
      section.classList.remove("is-horizontal-ready");
      cards.forEach((card) => card.classList.remove("is-active"));
      gsap.set(progressFill, { clearProps: "transform" });
      progress.setAttribute("aria-valuenow", "0");
      currentLabel.textContent = `01 / ${String(cards.length).padStart(2, "0")}`;
    };
  });

  media.add("(max-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
    cards.forEach((card) => {
      gsap.from(card.querySelector(".project-visual"), {
        clipPath: "inset(0 100% 0 0)",
        duration: 1.1,
        ease: "power4.out",
        scrollTrigger: { trigger: card, start: "top 78%" },
      });
      gsap.from(card.querySelector(".project-copy"), {
        y: 60,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: card, start: "top 78%" },
      });
    });
  });

  return () => media.revert();
}
