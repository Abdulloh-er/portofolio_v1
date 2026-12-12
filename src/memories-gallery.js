import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { memories } from "./data.js";

const escapeHTML = (value) =>
  String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);

export function memoriesGalleryMarkup() {
  const frames = memories
    .map((memory, index) => {
      const number = String(memory.id).padStart(2, "0");
      const image = memory.src
        ? `<img src="${escapeHTML(memory.src)}" alt="${escapeHTML(memory.alt)}" loading="${index < 5 ? "eager" : "lazy"}" decoding="async" style="object-position:${escapeHTML(memory.objectPosition || "center")}" />`
        : "";
      const ratio = memory.aspectRatio ? `style="aspect-ratio:${escapeHTML(memory.aspectRatio)}"` : "";

      return `
        <figure class="memory-card" style="--memory-angle:${(index * 360) / memories.length}deg">
          <div class="memory-photo" ${ratio}>
            ${image}
            <div class="memory-placeholder" role="img" aria-label="Memory ${number} photo slot. Add an image in src/data.js.">
              <span class="mono">FRAME / ${number}</span>
              <i aria-hidden="true"></i>
              <b>PHOTO SLOT</b>
              <small class="mono">ADD YOUR MEMORY</small>
            </div>
            <span class="memory-photo-mark mono" aria-hidden="true">${number} / 13</span>
          </div>
          <figcaption class="memory-caption mono">MEMORY ${number}</figcaption>
        </figure>
      `;
    })
    .join("");

  return `
    <section class="memories section" id="memories" data-scroll-section aria-labelledby="memories-title">
      <div class="section-label mono"><span>03</span><span>PERSONAL ARCHIVE / 001</span></div>
      <header class="memories-heading">
        <div>
          <p class="mono">PEOPLE / PLACES / TIME</p>
          <h2 id="memories-title">13 <em>MEMORIES.</em></h2>
        </div>
        <p class="memories-intro">A collection of moments, people, and stories worth remembering.</p>
      </header>
      <div class="memories-stage" role="region" aria-label="13-frame 3D photo gallery. Swipe or drag horizontally to explore.">
        <div class="memories-drag-layer">
          <div class="memories-ring">${frames}</div>
        </div>
      </div>
      <div class="memories-footer">
        <p class="mono"><span class="memories-live-dot" aria-hidden="true"></span> LESS THAN 15 FRAMES BUT COUNTLESS MEMORIES.</p>
        <span class="memories-drag-hint mono">DRAG TO EXPLORE</span>
        <button class="memories-rotation-control mono" type="button" aria-pressed="false">PAUSE ROTATION</button>
      </div>
    </section>
  `;
}

export function initMemoriesGallery({ reduceMotion }) {
  const section = document.querySelector("#memories");
  if (!section) return () => {};

  const stage = section.querySelector(".memories-stage");
  const dragLayer = section.querySelector(".memories-drag-layer");
  const ring = section.querySelector(".memories-ring");
  const cards = [...section.querySelectorAll(".memory-card")];
  const control = section.querySelector(".memories-rotation-control");
  const images = [...section.querySelectorAll(".memory-photo img")];

  let inView = false;
  let manuallyPaused = reduceMotion;
  let dragging = false;
  let dragStarted = false;
  let startX = 0;
  let startY = 0;
  let startRotation = 0;
  let dragRotation = 0;
  let rotation;
  let visibilityTrigger;
  let removeHandlers = () => {};

  const updateRadius = () => {
    const cardWidth = cards[0]?.offsetWidth || Math.min(window.innerWidth * 0.48, 286);
    const spacing = Math.max(12, cardWidth * 0.07);
    const radius = (cardWidth + spacing) / (2 * Math.sin(Math.PI / cards.length));
    section.style.setProperty("--memories-radius", `${radius}px`);
  };

  const imageLoaded = (event) => {
    const image = event.currentTarget;
    const frame = image.closest(".memory-photo");
    const memory = memories[Number(image.dataset.memoryIndex)];
    if (!memory.aspectRatio && image.naturalWidth && image.naturalHeight) {
      frame.style.aspectRatio = `${image.naturalWidth} / ${image.naturalHeight}`;
    }
    frame.classList.add("is-loaded");
    updateRadius();
  };

  const imageFailed = (event) => {
    event.currentTarget.closest(".memory-photo").classList.add("is-missing");
  };

  images.forEach((image, index) => {
    image.dataset.memoryIndex = String(index);
    image.addEventListener("load", imageLoaded);
    image.addEventListener("error", imageFailed);
    if (image.complete) {
      if (image.naturalWidth) imageLoaded({ currentTarget: image });
      else imageFailed({ currentTarget: image });
    }
  });

  const context = gsap.context(() => {
    rotation = gsap.to(ring, {
      rotationY: 360,
      duration: 50,
      repeat: -1,
      ease: "none",
      paused: true,
    });

    const setRotationState = () => {
      if (inView && !manuallyPaused && !dragging) rotation.play();
      else rotation.pause();
    };

    visibilityTrigger = ScrollTrigger.create({
      trigger: section,
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) => {
        inView = self.isActive;
        setRotationState();
      },
      onRefresh: (self) => {
        inView = self.isActive;
        updateRadius();
        setRotationState();
      },
    });

    const rect = section.getBoundingClientRect();
    inView = rect.top < window.innerHeight && rect.bottom > 0;
    updateRadius();
    if (reduceMotion) {
      control.disabled = true;
      control.textContent = "STATIC MODE";
      control.setAttribute("aria-pressed", "true");
    } else {
      setRotationState();
    }

    const setManualPause = (paused) => {
      manuallyPaused = paused;
      control.setAttribute("aria-pressed", String(paused));
      control.textContent = paused ? "RESUME ROTATION" : "PAUSE ROTATION";
      setRotationState();
    };

    const handlePointerDown = (event) => {
      if (!event.isPrimary || (event.pointerType === "mouse" && event.button !== 0)) return;
      dragging = true;
      dragStarted = false;
      startX = event.clientX;
      startY = event.clientY;
      startRotation = Number(gsap.getProperty(dragLayer, "rotationY")) || 0;
      dragRotation = startRotation;
      setRotationState();
      stage.setPointerCapture(event.pointerId);
    };

    const handlePointerMove = (event) => {
      if (!dragging) return;
      const deltaX = event.clientX - startX;
      const deltaY = event.clientY - startY;
      if (!dragStarted && Math.abs(deltaX) > 6 && Math.abs(deltaX) > Math.abs(deltaY)) {
        dragStarted = true;
        stage.classList.add("is-dragging");
      }
      if (!dragStarted) return;
      event.preventDefault();
      dragRotation = startRotation + deltaX * 0.34;
      gsap.set(dragLayer, { rotationY: dragRotation });
    };

    const handlePointerEnd = () => {
      if (!dragging) return;
      dragging = false;
      dragStarted = false;
      stage.classList.remove("is-dragging");
      setRotationState();
    };

    const handlePointerEnter = (event) => {
      if (event.pointerType === "mouse" && !manuallyPaused) {
        gsap.to(rotation, { timeScale: 0.40, duration: 0.90, overwrite: true });
      }
    };

    const handlePointerLeave = (event) => {
      if (event.pointerType === "mouse" && !manuallyPaused) {
        gsap.to(rotation, { timeScale: 1, duration: 0.5, overwrite: true });
      }
    };

    const handleControlClick = () => setManualPause(!manuallyPaused);

    control.addEventListener("click", handleControlClick);
    stage.addEventListener("pointerdown", handlePointerDown);
    stage.addEventListener("pointermove", handlePointerMove);
    stage.addEventListener("pointerup", handlePointerEnd);
    stage.addEventListener("pointercancel", handlePointerEnd);
    stage.addEventListener("lostpointercapture", handlePointerEnd);
    stage.addEventListener("pointerenter", handlePointerEnter);
    stage.addEventListener("pointerleave", handlePointerLeave);
    window.addEventListener("resize", updateRadius);

    removeHandlers = () => {
      control.removeEventListener("click", handleControlClick);
      stage.removeEventListener("pointerdown", handlePointerDown);
      stage.removeEventListener("pointermove", handlePointerMove);
      stage.removeEventListener("pointerup", handlePointerEnd);
      stage.removeEventListener("pointercancel", handlePointerEnd);
      stage.removeEventListener("lostpointercapture", handlePointerEnd);
      stage.removeEventListener("pointerenter", handlePointerEnter);
      stage.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("resize", updateRadius);
      visibilityTrigger.kill();
      gsap.killTweensOf(rotation);
      rotation.kill();
    };
  }, section);

  return () => {
    images.forEach((image) => {
      image.removeEventListener("load", imageLoaded);
      image.removeEventListener("error", imageFailed);
    });
    removeHandlers();
    context.revert();
  };
}
