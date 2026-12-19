import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { education, skills, projects } from "./data.js";
import { mountLobby } from "./lobby.js";
import { initMemoriesGallery, memoriesGalleryMarkup } from "./memories-gallery.js";
import { initWorksGallery } from "./works-gallery.js";
import { certificateArchiveMarkup, initCertificateArchive } from "./certificate-archive.js";

gsap.registerPlugin(ScrollTrigger);

const educationItems = education.map((item) => `<span>${item}</span><i>✳</i>`).join("");
const skillItems = skills
  .map(
    (skill) => `
  <button class="skill-row" type="button" aria-label="${skill.name}: ${skill.note}">
    <span class="skill-index mono">${skill.index}</span>
    <span class="skill-name">${skill.name}</span>
    <span class="skill-note mono">${skill.note}</span>
    <span class="skill-arrow" aria-hidden="true">↗</span>
  </button>
`,
  )
  .join("");

const projectItems = projects
  .map(
    (project, index) => `
  <article class="project project-${index + 1}">
    <div class="project-visual">
      <div class="project-index mono">${project.number}</div>
      <img src="${project.image}" alt="Pratinjau ${project.name}" loading="lazy" />
      <div class="project-frame" aria-hidden="true"></div>
    </div>
    <div class="project-copy">
      <p class="mono project-kicker">SELECTED WORK / ${project.number}</p>
      <h3>${project.name}</h3>
      <p class="project-description">${project.description}</p>
      <div class="tech-list">${project.technologies.map((tech) => `<span>${tech}</span>`).join("")}</div>
      <div class="project-links">
        ${project.liveUrl ? `<a href="${project.liveUrl}" target="_blank" rel="noreferrer">LIVE SITE ↗</a>` : `<span class="link-placeholder">LIVE URL — EDITABLE</span>`}
        ${project.repoUrl ? `<a href="${project.repoUrl}" target="_blank" rel="noreferrer">GITHUB ↗</a>` : `<span class="link-placeholder">REPOSITORY — EDITABLE</span>`}
      </div>
    </div>
  </article>
`,
  )
  .join("");

document.querySelector("#app").innerHTML = `
  <div id="lobby-mount"></div>
  <div class="portfolio-shell" aria-hidden="true">
  <div class="page-progress"><span></span></div>
  <header class="nav-shell">
    <a class="brand" href="#home" aria-label="Abdulloh - kembali ke beranda">🜲<span>.</span></a>
    <nav class="desktop-nav" aria-label="Navigasi utama">
      <a href="#home" data-nav="home">HOME <b>01</b></a>
      <a href="#about" data-nav="about">ABOUT <b>02</b></a>
      <a href="#memories" data-nav="memories">MEMORIES <b>03</b></a>
      <a href="#skills" data-nav="skills">SKILLS <b>04</b></a>
      <a href="#works" data-nav="works">WORKS <b>05</b></a>
    </nav>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu">
      <span>MENU</span><i></i>
    </button>
  </header>
  <nav id="mobile-menu" class="mobile-menu" aria-label="Navigasi mobile" aria-hidden="true">
    <a href="#home"><span>01</span>HOME</a>
    <a href="#about"><span>02</span>ABOUT</a>
    <a href="#memories"><span>03</span>MEMORIES</a>
    <a href="#skills"><span>04</span>SKILLS</a>
    <a href="#works"><span>05</span>WORKS</a>
  </nav>

  <main>
    <section class="hero" id="home" data-scroll-section>
      <div class="hero-grid" aria-hidden="true"></div>
      <p class="hero-label mono">
        <span><i></i> Ngoding? makanan sehari2.</span>
        <span>SINCE 2025</span>
      </p>
      <div class="hero-editorial">
       
        <h1 class="hero-headline">
          <span class="headline-line">THINK,<i>BUILD,</i></span>
          <span class="headline-line"><em>EXPERIMENT.</em></span>
        </h1>
        <p class="hero-description">
          Halooo, saya abdulloh AKA(also know as) aerang 𐀪, ngoding udah jadi keseharian, ngajar? ya pernah dongg 🕮 (HTML & CSS Dasar), banyak lagi deh pokoknya klik aja tombol di bawah.</p>
        <div class="hero-actions">
          <a class="hero-cta" href="#works"><span>VIEW WORKS</span><b>↗</b></a>
          <a class="hero-text-link" href="#about">MENGENAL SAYA <span>↓</span></a>
        </div>
      </div>
      <figure class="hero-portrait">
        <div class="portrait-frame" aria-hidden="true"></div>
        <img src="/assets/images/malioboro.jpeg" alt="Foto pribadi Abdulloh" fetchpriority="high" />
        <figcaption class="mono"><span>ABDULLOH</span><span>ARN-262</span></figcaption>
      </figure>
      <div class="hero-track mono" aria-label="Minat Abdulloh">
        <span>WEB DEVELOPMENT</span>
        <span>FRONTEND</span>
        <span>UI / UX</span>
      </div>
      <div class="hero-name" aria-label="Abdulloh">ABDULLOH</div>
      <div class="hero-marker marker-red" aria-hidden="true"></div>
      <div class="hero-marker marker-line" aria-hidden="true"></div>
      <div class="hero-marker marker-dot" aria-hidden="true"></div>
      <a class="scroll-cue" href="#about" aria-label="Geser untuk mengenal Abdulloh"><span>SCROLL</span><i></i></a>
    </section>

    <div class="education-marquee" aria-label="Perjalanan pendidikan">
      <div class="marquee-track" aria-hidden="true">${educationItems}${educationItems}</div>
    </div>

    <section class="about section" id="about" data-scroll-section>
      <div class="section-label mono"><span>02</span><span>ABOUT / INTRODUCTION</span></div>
      <div class="about-stage">
        <p class="about-eyebrow reveal-text">PELAJAR / PEMBUAT / PEMBELAJAR</p>
        <h2 class="about-title">
          <span>Pelajar,</span><span>programmer amatir,</span><span>dan creative developer.</span>
        </h2>
        <div class="about-aside"><p class="mono">IDENTITY 001</p>
        <p>
        Simple, saya suka ngoding 🖳, side quest nya? main game biasanya sih mlbb soalnya temen kebanyakan mainnya ituh, makan♨? emm lebi suka nyemil.</p>
        </div>
        <div class="about-image"><img src="/assets/images/hombruno.png" alt="Abdulloh dalam komposisi profil" loading="lazy" /><span class="mono">Trail run 𒆙</span></div>
        <blockquote>“Somethigs are better seen .<br />than explained.”</blockquote>
      </div>
    </section>

    ${memoriesGalleryMarkup()}

    <section class="skills section" id="skills" data-scroll-section>
      <div class="section-label mono"><span>04</span><span>SKILLS / TOOLKIT</span></div>
      <div class="skills-heading"><p class="mono">TECHNICAL EXPRESSIONS</p><h2>What I<br /><em>work with.</em></h2></div>
      <div class="skills-list">${skillItems}</div>
    </section>

    <section class="works section" id="works" data-scroll-section>
      <div class="section-label mono"><span>05</span><span>WORKS / SELECTED PROJECTS</span></div>
      <div class="works-pin">
        <header class="works-heading"><p class="mono">PROJECT ARCHIVE</p><h2>Selected<br /><em>experiments.</em></h2></header>
        <div class="projects-viewport" role="region" aria-label="Selected projects">
          <div class="projects">${projectItems}</div>
        </div>
        <div class="works-scroll-footer">
          <span class="works-scroll-hint mono"><i aria-hidden="true"></i> SCROLL TO EXPLORE</span>
          <div class="works-progress" role="progressbar" aria-label="Project gallery progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
            <span class="works-progress-fill"></span>
          </div>
          <span class="works-current mono">01 / ${String(projects.length).padStart(2, "0")}</span>
        </div>
      </div>
    </section>

    ${certificateArchiveMarkup()}

  </main>

  <footer id="contact">
    <div class="footer-mark">ABDULLOH<span>.</span></div>
    <div class="footer-content">
      <p class="mono">LET'S BUILD SOMETHING</p>
      <a class="footer-email" href="mailto:abdul.prime.id@gmail.com">abdul.prime.id@gmail.com</a>
      <div class="footer-links"><a href="https://github.com/Abdulloh-er" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="https://instagram.com/b_dullllls" target="_blank" rel="noreferrer">INSTAGRAM ↗</a><a href="mailto:abdul.prime.id@gmail.com">EMAIL ↗</a></div>
      <p class="copyright mono">© 2026 ABDULLOH. ALL RIGHTS RESERVED.</p>
    </div>
  </footer>
  </div>
`;

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const lenis = new Lenis({
  duration: reduceMotion ? 0 : 1.15,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: !reduceMotion,
});

lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const target = document.querySelector(anchor.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    lenis.scrollTo(target, { offset: -80, duration: reduceMotion ? 0 : 1.25 });
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  mobileMenu.setAttribute("aria-hidden", "true");
  document.body.classList.remove("menu-open");
  lenis.start();
}
menuToggle.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!open));
  mobileMenu.setAttribute("aria-hidden", String(open));
  document.body.classList.toggle("menu-open", !open);
  open ? lenis.start() : lenis.stop();
});
mobileMenu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

mountLobby({
  lenis,
  reduceMotion,
  onEnter: () => {
    closeMenu();
  },
});

initMemoriesGallery({ reduceMotion });
initWorksGallery();
export const disposeCertificateArchive = initCertificateArchive();

const sections = ["home", "about", "memories", "skills", "works"];
sections.forEach((id) => {
  ScrollTrigger.create({
    trigger: `#${id}`,
    start: "top center",
    end: "bottom center",
    onEnter: () => setActiveNav(id),
    onEnterBack: () => setActiveNav(id),
  });
});
function setActiveNav(id) {
  document.querySelectorAll("[data-nav]").forEach((link) => link.classList.toggle("active", link.dataset.nav === id));
}

gsap.to(".page-progress span", {
  scaleX: 1,
  ease: "none",
  scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: true },
});

if (!reduceMotion) {
  gsap
    .timeline({ defaults: { ease: "power4.out" } })
    .from(".hero-grid", { opacity: 0, duration: 0.8 })
    .from(".hero-label, .hero-index", { y: 18, opacity: 0, duration: 0.65, stagger: 0.08 }, "-=0.45")
    .from(".headline-line", { yPercent: 115, opacity: 0, duration: 1.05, stagger: 0.12 }, "-=0.35")
    .from(".hero-description, .hero-actions", { y: 24, opacity: 0, duration: 0.75, stagger: 0.1 }, "-=0.65")
    .from(".hero-portrait", { x: 70, opacity: 0, clipPath: "inset(0 100% 0 0)", duration: 1.25 }, "-=0.9")
    .from(".hero-name, .hero-track", { y: 30, opacity: 0, duration: 0.8, stagger: 0.08 }, "-=0.55");

  gsap.to(".hero-portrait", {
    yPercent: 8,
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
  });
  gsap.to(".hero-editorial", {
    y: -35,
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
  });
  gsap.to(".hero-name", {
    xPercent: -3,
    ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
  });
  gsap.to(".marker-red", { y: -18, ease: "sine.inOut", repeat: -1, yoyo: true, duration: 2.8 });
  gsap.to(".marker-line", { x: 18, ease: "sine.inOut", repeat: -1, yoyo: true, duration: 3.6 });
  gsap.to(".marker-dot", { y: 12, x: -8, ease: "sine.inOut", repeat: -1, yoyo: true, duration: 4.2 });

  gsap.utils.toArray(".about-title span").forEach((line) => {
    gsap.from(line, {
      yPercent: 115,
      opacity: 0.2,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: { trigger: line, start: "top 82%", once: true },
    });
  });
  gsap.from(".about-image", {
    y: 120,
    rotate: 4,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out",
    scrollTrigger: { trigger: ".about-stage", start: "top 65%" },
  });
  gsap.to(".about-image img", {
    yPercent: 10,
    ease: "none",
    scrollTrigger: { trigger: ".about-stage", start: "top bottom", end: "bottom top", scrub: 1 },
  });

  gsap.from(".skill-row", {
    xPercent: 8,
    opacity: 0,
    stagger: 0.08,
    duration: 0.8,
    ease: "power3.out",
    scrollTrigger: { trigger: ".skills-list", start: "top 75%" },
  });
}

document.querySelectorAll(".skill-row").forEach((row) => {
  row.addEventListener("mouseenter", () => row.classList.add("is-hovered"));
  row.addEventListener("mouseleave", () => row.classList.remove("is-hovered"));
});

window.addEventListener("resize", () => ScrollTrigger.refresh());
