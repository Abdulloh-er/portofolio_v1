import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { certificates } from "./data.js";

const escapeHTML = (value) =>
  String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);

const archiveEntryMarkup = (certificate) => {
  if (!certificate.title || !certificate.url) {
    return `
      <article class="certificate-slot">
        <span class="certificate-slot-number mono">${escapeHTML(certificate.number)}</span>
        <div class="certificate-slot-mark" aria-hidden="true"><i></i><i></i><i></i></div>
        <p class="mono">ARCHIVE SLOT / ${escapeHTML(certificate.number)}</p>
        <span class="certificate-slot-note">Ruang untuk capaian berikutnya.</span>
      </article>
    `;
  }

  return `
    <article class="certificate-record">
      <span class="mono">RECORD / ${escapeHTML(certificate.number)}</span>
      <div>
        <h3>${escapeHTML(certificate.title)}</h3>
        <p class="mono">${escapeHTML(certificate.platform || "Platform belum ditambahkan")}</p>
      </div>
      <a href="${escapeHTML(certificate.url)}" target="_blank" rel="noopener noreferrer">
        VIEW RECORD <span aria-hidden="true">↗</span>
      </a>
    </article>
  `;
};

export function certificateArchiveMarkup() {
  const [featured, ...archiveEntries] = certificates;
  const preview = featured.previewUrl
    ? `<img class="certificate-image" src="${escapeHTML(featured.previewUrl)}" alt="Sertifikat ${escapeHTML(featured.title)} yang diterbitkan oleh ${escapeHTML(featured.platform)} untuk Abdulloh." loading="lazy" decoding="async" />`
    : "";
  const verification = featured.verified
    ? `<span class="certificate-verified"><i aria-hidden="true"></i> VERIFIED CERTIFICATE</span>`
    : "";

  return `
    <section class="certificate-archive section" id="certificates" data-scroll-section aria-labelledby="certificates-title">
      <div class="section-label mono"><span>06</span><span>MY ACHIEVEMENTS / 01</span></div>
      <div class="certificate-intro">
        <div class="certificate-heading">
          <p class="mono">A RECORD OF LEARNING</p>
          <h2 id="certificates-title">Proof of<br /><em>Progress.</em></h2>
        </div>
        <div class="certificate-intro-aside">
          <span class="certificate-intro-index mono" aria-hidden="true">01</span>
          <p>Sertifikat ini menjadi dokumentasi proses belajar dan pengembangan kemampuan—sebuah penanda kecil dari hal-hal yang terus saya bangun.</p>
        </div>
        <span class="certificate-orbit" aria-hidden="true"><i></i></span>
      </div>

      <article class="certificate-feature">
        <div class="certificate-preview-column">
          <div class="certificate-preview" aria-label="Pratinjau sertifikat">
            <div class="certificate-preview-topline mono"><span>MAHIR.DEV ACADEMY</span><span>PUBLIC RECORD</span></div>
            <div class="certificate-image-wrap">
              <div class="certificate-fallback" aria-hidden="true">
                <span class="certificate-fallback-mark">A<span>.</span></span>
                <span class="mono">CERTIFICATE PREVIEW</span>
                <i></i><i></i><i></i>
              </div>
              ${preview}
              <span class="certificate-spotlight" aria-hidden="true"></span>
            </div>
            <div class="certificate-preview-foot mono"><span>DOCUMENT / ${escapeHTML(featured.number)}</span><span>ISSUED BY MAHIR.DEV</span></div>
          </div>
          <span class="certificate-coordinate mono" aria-hidden="true">ARCHIVE COORDINATE — 06 / 01</span>
        </div>

        <div class="certificate-details">
          <div class="certificate-detail-top">
            <p class="mono">FEATURED RECORD / ${escapeHTML(featured.number)}</p>
            ${verification}
          </div>
          <div>
            <p class="certificate-platform mono">${escapeHTML(featured.platform || "Platform belum ditambahkan")}</p>
            <h3>${escapeHTML(featured.title || "Nama sertifikat belum ditambahkan")}</h3>
          </div>
          <div class="certificate-metadata">
            <div><span class="mono">ISSUED</span><p>${escapeHTML(featured.issuedAt || "Belum dicantumkan")}</p></div>
            <div><span class="mono">CREDENTIAL ID</span><p>${escapeHTML(featured.credentialId || "Belum dicantumkan")}</p></div>
          </div>
          <p class="certificate-note">Sebuah catatan nyata dari proses belajar web development—tersimpan di arsip, siap ditelusuri kembali.</p>
          <a class="certificate-cta" href="${escapeHTML(featured.url)}" target="_blank" rel="noopener noreferrer">
            <span>VIEW CERTIFICATE</span><b aria-hidden="true">↗</b>
          </a>
          <span class="certificate-detail-index mono" aria-hidden="true">01 <i>—</i> 01</span>
        </div>
      </article>

      <div class="certificate-archive-heading">
        <p class="mono">THE ARCHIVE</p><span class="mono">MORE TO COME, IN TIME</span>
      </div>
      <div class="certificate-archive-grid">${archiveEntries.map(archiveEntryMarkup).join("")}</div>
    </section>
  `;
}

export function initCertificateArchive() {
  const section = document.querySelector("#certificates");
  if (!section) return () => {};

  const image = section.querySelector(".certificate-image");
  const onImageError = () => section.querySelector(".certificate-preview").classList.add("is-missing");
  image?.addEventListener("error", onImageError);

  const context = gsap.context(() => {
    const media = gsap.matchMedia(section);
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".certificate-heading > *, .certificate-intro-aside > *", {
        y: 28,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: section.querySelector(".certificate-intro"), start: "top 78%", once: true },
      });

      gsap.from(".certificate-preview, .certificate-details > *", {
        y: 42,
        opacity: 0,
        scale: 0.985,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: { trigger: section.querySelector(".certificate-feature"), start: "top 76%", once: true },
      });

      gsap.from(".certificate-slot, .certificate-record", {
        y: 24,
        opacity: 0,
        stagger: 0.12,
        duration: 0.75,
        ease: "power3.out",
        scrollTrigger: { trigger: section.querySelector(".certificate-archive-grid"), start: "top 88%", once: true },
      });

      const spotlight = gsap.to(".certificate-spotlight", {
        xPercent: 18,
        yPercent: -14,
        duration: 8,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        paused: true,
      });

      ScrollTrigger.create({
        trigger: section.querySelector(".certificate-preview"),
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => (self.isActive ? spotlight.play() : spotlight.pause()),
      });

      gsap.to(".certificate-orbit", {
        yPercent: -18,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1 },
      });
      gsap.to(".certificate-intro-index", {
        yPercent: 12,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 1.6 },
      });
    }, section);

    return () => media.revert();
  }, section);

  return () => {
    image?.removeEventListener("error", onImageError);
    context.revert();
  };
}
