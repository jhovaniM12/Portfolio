import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

let activeCleanups: (() => void)[] = [];

export function cleanupAnimations() {
  activeCleanups.forEach((fn) => fn());
  activeCleanups = [];
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
}

function heroIntro() {
  const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
  tl.from(".hero-identity", { y: 20, opacity: 0, duration: 0.7 })
    .from(".hero h1 .line > span", { yPercent: 115, duration: 1.1, stagger: 0.12 }, "-=0.45")
    .from(".hero-lead", { y: 22, opacity: 0, duration: 0.8 }, "-=0.7")
    .from(".hero .actions > *", { y: 18, opacity: 0, duration: 0.7, stagger: 0.08 }, "-=0.6")
    .from(".portrait-wrap", { y: 40, opacity: 0, scale: 0.94, duration: 1.2 }, 0.25)
    .from(".tech-strip > *", { y: 14, opacity: 0, duration: 0.6, stagger: 0.06 }, "-=0.8")
    .from(".site-nav", { yPercent: -100, duration: 0.8 }, 0);
  activeCleanups.push(() => tl.kill());
}

function parallax() {
  const mm = gsap.matchMedia();
  const galaxy = document.querySelector<HTMLElement>(".hero-galaxy[data-parallax]");
  if (galaxy) {
    const factor = Number(galaxy.dataset.parallax) || -0.08;
    gsap.to(galaxy, {
      y: () => factor * window.innerHeight * 2,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    });
  }
  mm.add("(min-width: 901px)", () => {
    const portrait = document.querySelector<HTMLElement>(".portrait-wrap[data-parallax]");
    if (!portrait) return;
    gsap.to(portrait, {
      y: () => -Math.min(44, window.innerHeight * 0.05),
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
    });
  });
  activeCleanups.push(() => mm.revert());
}

function scrollProgress() {
  const bar = document.querySelector<HTMLElement>(".scroll-progress");
  const nav = document.querySelector<HTMLElement>(".site-nav");
  if (!bar) return;
  nav?.classList.toggle("is-compact", window.scrollY > 40);
  gsap.to(bar, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
  ScrollTrigger.create({
    start: 40,
    end: "max",
    onUpdate: (self) => nav?.classList.toggle("is-compact", self.scroll() > 40),
  });
}

function counters(immediateInView: boolean) {
  document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
    const end = Number(el.dataset.count);
    const suffix = el.dataset.suffix ?? "";
    if (reduced || (immediateInView && el.getBoundingClientRect().top < window.innerHeight + 80)) {
      el.textContent = `${end}${suffix}`;
      return;
    }
    const state = { v: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () => gsap.to(state, { v: end, duration: 1.6, ease: "power2.out", onUpdate: () => { el.textContent = `${Math.round(state.v)}${suffix}`; } }),
    });
  });
}

function timeline() {
  const line = document.querySelector<HTMLElement>(".timeline-line");
  if (!line) return;
  gsap.fromTo(line, { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".timeline", start: "top 75%", end: "bottom 60%", scrub: true } });
}

function sectionHeadings() {
  gsap.utils.toArray<HTMLElement>(".section-label").forEach((label) => {
    gsap.fromTo(label, { "--line": 0 }, { "--line": 1, duration: 1, ease: "power3.out", scrollTrigger: { trigger: label, start: "top 90%", once: true } });
  });
}

function tilt() {
  if (!finePointer) return;
  document.querySelectorAll<HTMLElement>(".tilt").forEach((el) => {
    const max = Number(el.dataset.tiltMax) || 8;
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.style.setProperty("--mx", `${px * 100}%`);
      el.style.setProperty("--my", `${py * 100}%`);
      el.style.transform = `perspective(900px) rotateX(${(0.5 - py) * max}deg) rotateY(${(px - 0.5) * max * 1.4}deg) translateZ(0)`;
    });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });
}

function magnetic() {
  if (!finePointer) return;
  document.querySelectorAll<HTMLElement>(".magnetic").forEach((el) => {
    const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - (r.left + r.width / 2)) * 0.28);
      y((e.clientY - (r.top + r.height / 2)) * 0.35);
    });
    el.addEventListener("pointerleave", () => { x(0); y(0); });
  });
}

function cursorGlow(signal: AbortSignal) {
  if (!finePointer) return;
  document.querySelectorAll(".cursor-glow").forEach((el) => el.remove());
  const glow = document.createElement("div");
  glow.className = "cursor-glow";
  glow.setAttribute("aria-hidden", "true");
  document.body.appendChild(glow);
  const x = gsap.quickTo(glow, "x", { duration: 0.6, ease: "power3.out" });
  const y = gsap.quickTo(glow, "y", { duration: 0.6, ease: "power3.out" });
  window.addEventListener("pointermove", (e) => { glow.classList.add("is-on"); x(e.clientX); y(e.clientY); }, { passive: true, signal });
  document.addEventListener("pointerleave", () => glow.classList.remove("is-on"), { signal });
  activeCleanups.push(() => glow.remove());
}

function projectFilters(signal: AbortSignal) {
  const group = document.querySelector<HTMLElement>(".project-filters");
  const pill = group?.querySelector<HTMLElement>(".filter-pill");
  const buttons = [...(group?.querySelectorAll<HTMLButtonElement>(".pfilter") ?? [])];
  const groups = document.querySelectorAll<HTMLElement>(".project-group");
  if (!group || !pill) return;
  const movePill = (btn: HTMLElement) => { pill.style.width = `${btn.offsetWidth}px`; pill.style.transform = `translateX(${btn.offsetLeft}px)`; };
  const active = () => buttons.find((b) => b.classList.contains("is-active")) ?? buttons[0];
  movePill(active());
  window.addEventListener("resize", () => movePill(active()), { signal });
  buttons.forEach((btn) => btn.addEventListener("click", () => {
    const filter = btn.dataset.pfilter;
    buttons.forEach((b) => { b.classList.toggle("is-active", b === btn); b.setAttribute("aria-pressed", String(b === btn)); });
    movePill(btn);
    groups.forEach((group) => {
      group.hidden = filter !== "all" && group.dataset.type !== filter;
      if (!group.hidden && !reduced) {
        group.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], { duration: 350, easing: "ease-out" });
      }
    });
  }, { signal }));
}

export function initAnimations(options: { skipIntro?: boolean } = {}) {
  cleanupAnimations();
  const controller = new AbortController();
  activeCleanups.push(() => controller.abort());

  projectFilters(controller.signal);
  if (reduced) { counters(true); return; }
  if (!options.skipIntro) heroIntro();
  parallax();
  scrollProgress();
  counters(Boolean(options.skipIntro));
  timeline();
  sectionHeadings();
  tilt();
  magnetic();
  cursorGlow(controller.signal);
  ScrollTrigger.refresh();
}
