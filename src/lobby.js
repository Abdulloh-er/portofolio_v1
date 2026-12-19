import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function mountLobby({ lenis, reduceMotion, onEnter }) {
  const mount = document.querySelector("#lobby-mount");
  const portfolio = document.querySelector(".portfolio-shell");

  mount.innerHTML = `
    <div class="lobby-scroll-track" aria-hidden="true"></div>
    <section class="lobby" aria-label="Pembuka portfolio Abdulloh">
      <div class="lobby-grid" aria-hidden="true"></div>
      <div class="lobby-topline mono">
        <span><i></i> ENTRANCE</span>
        <span>001 — 2026</span>
      </div>

      <div class="lobby-name" aria-label="ABDULLOH">
        <span class="lobby-a-wrap" aria-hidden="true">
          <svg class="lobby-a" viewBox="0 0 100 100" role="img" aria-label="Huruf A">
            <path d="M50 1L98 99H63L56 74H44L37 99H2Z" />
          </svg>
        </span>
        <span class="lobby-rest">B</span>
        <span class="lobby-rest">D</span>
        <span class="lobby-rest">U</span>
        <span class="lobby-rest">L</span>
        <span class="lobby-rest">L</span>
        <span class="lobby-rest">O</span>
        <span class="lobby-rest">H</span>
      </div>

      <div class="lobby-side-label mono" aria-hidden="true">SCROLL TO ENTER</div>
      <div class="lobby-coordinate mono" aria-hidden="true">LAT 7.8014° S / LNG 110.3647° E</div>
      <div class="lobby-crosshair" aria-hidden="true"><i></i><i></i></div>
      <div class="lobby-orbit lobby-orbit-one" aria-hidden="true"></div>
      <div class="lobby-orbit lobby-orbit-two" aria-hidden="true"></div>
      ${Array.from({ length: 12 }, (_, index) => `<span class="lobby-particle particle-${index + 1}" aria-hidden="true"></span>`).join("")}

      <button class="lobby-skip mono" type="button">SKIP INTRO ↗</button>

      <div class="lobby-reveal" aria-hidden="true"></div>
    </section>
    <div class="lobby-loading" role="status" aria-live="polite" aria-hidden="true">
      <div class="lobby-loading-top mono"><span>ABDULLOH / SYSTEM</span><span>ENTERING PORTFOLIO</span></div>
      <div class="lobby-loading-main">
        <p class="mono">LOADING EXPERIENCE</p>
        <div class="lobby-counter"><span>00</span><i>%</i></div>
        <div class="lobby-progress"><span></span></div>
      </div>
    </div>
  `;

  document.body.classList.add("lobby-active");
  document.documentElement.classList.add("lobby-active");
  portfolio.style.display = "none";
  lenis.start();
  history.scrollRestoration = "manual";
  window.scrollTo(0, 0);
  lenis.scrollTo(0, { immediate: true });
  window.requestAnimationFrame(() => {
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.scrollTo(0, 0);
    lenis.scrollTo(0, { immediate: true });
    window.requestAnimationFrame(() => {
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      window.scrollTo(0, 0);
      lenis.scrollTo(0, { immediate: true });
      ScrollTrigger.refresh();
    });
  });

  const lobby = mount.querySelector(".lobby");
  const track = mount.querySelector(".lobby-scroll-track");
  const aWrap = mount.querySelector(".lobby-a-wrap");
  const skip = mount.querySelector(".lobby-skip");
  const loading = mount.querySelector(".lobby-loading");

  let phase = "lobby-active";
  let endpointHandled = false;
  let loadingTween;
  let zoomTimeline;
  let introTimeline;
  const decorativeTweens = [];
  const lobbyScrollTriggers = [];
  const fadeStart = 0.6;

  function calculateLetterScale() {
    const rect = aWrap.getBoundingClientRect();
    const width = aWrap.offsetWidth;
    const height = aWrap.offsetHeight;
    if (!width || !height) return { scale: 30, x: 0, y: 0 };

    const viewport = lobby.getBoundingClientRect();
    const currentX = Number(gsap.getProperty(aWrap, "x")) || 0;
    const currentY = Number(gsap.getProperty(aWrap, "y")) || 0;
    const centerX = rect.left + rect.width / 2 - currentX;
    const centerY = rect.top + rect.height / 2 - currentY;
    const targetX = viewport.left + viewport.width / 2 - centerX;
    const targetY = viewport.top + viewport.height / 2 - centerY;
    const farthestCorner = Math.hypot(viewport.width / 2, viewport.height / 2);

    return {
      scale: Math.max((2 * farthestCorner) / width, (2 * farthestCorner) / height) * 1.08,
      x: targetX,
      y: targetY,
    };
  }

  const letterTransform = calculateLetterScale();

  if (!reduceMotion) {
    introTimeline = gsap.timeline({ defaults: { ease: "power4.out" } })
      .from(".lobby-topline", { y: -24, opacity: 0, duration: 0.8 })
      .from(".lobby-name", { y: 70, opacity: 0, scale: 0.92, duration: 1.35 }, "-=0.4")
      .from(".lobby-side-label, .lobby-coordinate, .lobby-skip", { opacity: 0, x: 14, duration: 0.65, stagger: 0.08 }, "-=0.7");

    decorativeTweens.push(gsap.to(".lobby-particle", {
      y: "random(-34, 34)",
      x: "random(-28, 28)",
      rotation: "random(-180, 180)",
      duration: "random(2.4, 5)",
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: { each: 0.12, from: "random" },
    }));
    decorativeTweens.push(gsap.to(".lobby-orbit-one", { rotation: 360, duration: 18, repeat: -1, ease: "none" }));
    decorativeTweens.push(gsap.to(".lobby-orbit-two", { rotation: -360, duration: 24, repeat: -1, ease: "none" }));
    decorativeTweens.push(gsap.to(".lobby-crosshair", { rotation: 180, duration: 12, repeat: -1, ease: "none" }));

    zoomTimeline = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: track,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (trigger) => {
          if (phase !== "loading-active" && phase !== "portfolio-active") {
            phase = trigger.progress >= fadeStart ? "lobby-revealing-loading" : "lobby-active";
          }
          const endpointTolerance = 1 / Math.max(1, trigger.end - trigger.start);
          if (trigger.progress >= 1 - endpointTolerance) finishLobby();
        },
      },
    });
    lobbyScrollTriggers.push(zoomTimeline.scrollTrigger);

    zoomTimeline
      .to(aWrap, {
        x: () => calculateLetterScale().x,
        y: () => calculateLetterScale().y,
        scale: () => calculateLetterScale().scale,
        duration: 0.8,
        transformOrigin: "50% 50%",
      })
      .to(".lobby-rest", {
        opacity: 0,
        yPercent: -55,
        duration: 0.2,
      }, "<");
    zoomTimeline.to(lobby, {
      opacity: 0,
      duration: 0.4,
    }, fadeStart);
  } else {
    gsap.set(aWrap, letterTransform);
    gsap.set(".lobby-rest", { opacity: 0 });
    gsap.set(lobby, { opacity: 0 });
    startLoading();
  }

  function finishLobby() {
    if (endpointHandled || phase === "loading-active" || phase === "portfolio-active") return;
    endpointHandled = true;
    phase = "lobby-revealing-loading";
    lobbyScrollTriggers.forEach((trigger) => trigger.disable(false, true));
    zoomTimeline?.kill();
    window.requestAnimationFrame(() => {
      if (phase !== "lobby-revealing-loading") return;
      gsap.set(aWrap, calculateLetterScale());
      gsap.set(".lobby-rest", { opacity: 0, yPercent: -55 });
      gsap.set(lobby, { opacity: 0 });
      startLoading();
    });
  }

  function startLoading() {
    if (phase === "loading-active" || phase === "portfolio-active") return;
    endpointHandled = true;
    phase = "loading-active";
    loading.setAttribute("aria-hidden", "false");
    skip.disabled = true;
    lenis.stop();
    introTimeline?.kill();
    decorativeTweens.forEach((tween) => tween.kill());
    lobbyScrollTriggers.forEach((trigger) => trigger.disable(false, true));
    gsap.set(lobby, { opacity: 0 });
    window.removeEventListener("resize", handleResize);
    window.visualViewport?.removeEventListener("resize", handleResize);
    gsap.to(".lobby-topline, .lobby-side-label, .lobby-coordinate, .lobby-skip, .lobby-particle, .lobby-orbit, .lobby-crosshair", {
      opacity: 0,
      duration: reduceMotion ? 0 : 0.25,
    });

    const state = { percentage: 0 };
    loadingTween = gsap.to(state, {
      percentage: 100,
      duration: reduceMotion ? 0.6 : 2,
      ease: "power2.inOut",
      onUpdate: () => {
        const value = Math.round(state.percentage);
        loading.querySelector(".lobby-counter span").textContent = String(value).padStart(2, "0");
        gsap.set(".lobby-progress span", { scaleX: value / 100 });
      },
      onComplete: enterPortfolio,
    });
  }

  function enterPortfolio() {
    if (phase === "portfolio-active") return;
    const loadingWasActive = phase === "loading-active";
    phase = "portfolio-active";
    loading.setAttribute("aria-hidden", "true");
    if (!loadingWasActive) gsap.set(lobby, { opacity: 1 });
    if (loadingTween) loadingTween.kill();
    if (introTimeline) introTimeline.kill();
    if (zoomTimeline) zoomTimeline.kill();
    decorativeTweens.forEach((tween) => tween.kill());
    skip.removeEventListener("click", enterPortfolio);
    window.removeEventListener("resize", handleResize);
    window.visualViewport?.removeEventListener("resize", handleResize);
    lobbyScrollTriggers.forEach((trigger) => trigger.kill(false, true));

    const reveal = mount.querySelector(".lobby-reveal");
    const duration = reduceMotion ? 0.35 : 0.9;

    gsap
      .timeline({
        onComplete: () => {
          portfolio.style.display = "block";
          portfolio.setAttribute("aria-hidden", "false");
          portfolio.classList.add("is-visible");
          mount.replaceChildren();
          document.body.classList.remove("lobby-active");
          document.documentElement.classList.remove("lobby-active");
          window.scrollTo(0, 0);
          lenis.start();
          lenis.scrollTo(0, { immediate: true });
          ScrollTrigger.refresh(true);
          onEnter?.();
        },
      })
      .to(loading, { autoAlpha: 0, duration: reduceMotion ? 0.1 : 0.25 })
      .set(reveal, { clipPath: "circle(0% at 50% 50%)" })
      .set(portfolio, { visibility: "visible" })
      .to(reveal, {
        clipPath: "circle(150% at 50% 50%)",
        duration,
        ease: "power4.inOut",
      }, "-=0.05")
      .set(lobby, { visibility: "hidden" });
  }

  if (skip) {
    skip.addEventListener("click", enterPortfolio);
  }

  function handleResize() {
    if (phase === "loading-active" || phase === "portfolio-active" || reduceMotion) return;
    if (zoomTimeline) zoomTimeline.invalidate();
    ScrollTrigger.refresh();
  }

  window.addEventListener("resize", handleResize);
  window.visualViewport?.addEventListener("resize", handleResize);
}
