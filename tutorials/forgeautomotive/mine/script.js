import gsap from "gsap";
import { SplitText } from "gsap/all";
import Lenis from "lenis";

// Keeps data-viewport on <html> in sync with the window width.
import "ap-ds-storybook/styles/viewport-sync.js";


gsap.registerPlugin(SplitText);

const lenis = new Lenis({
  wrapper: document.querySelector(".page-container"),
  content: document.querySelector(".page-content"),
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

const navToggler = document.querySelector(".nav-toggler");
const pageContainer = document.querySelector(".page-container");
const menuContent = document.querySelector(".menu-content");

let isMenuOpen = false;

const tl = gsap.timeline({ paused: true });

tl.to(pageContainer, {
  clipPath: "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)",
  scale: 0.5,
  duration: 1,
  ease: "power3.inOut",
});

tl.to(
  menuContent,
  {
    z: 0,
    filter: "blur(0px)",
    opacity: 1,
    duration: 1,
    ease: "power3.inOut",
  },
  "-=0.8",
);

navToggler.addEventListener("click", () => {
  isMenuOpen = !isMenuOpen;
  isMenuOpen ? tl.play() : tl.reverse();
});

const hoverLinks = document.querySelectorAll(
  ".menu-link a, .menu-secondary-link a",
);

hoverLinks.forEach((link) => {
  const text = link.textContent;
  link.innerHTML = `<span class="line original">${text}</span><span class="line clone">${text}</span>`;

  const originalChars = new SplitText(link.querySelector(".original"), {
    type: "chars",
  }).chars;

  const cloneChars = new SplitText(link.querySelector(".clone"), {
    type: "chars",
  }).chars;

  gsap.set(link.querySelector(".clone"), { yPercent: 100 });

  const pairs = originalChars.flatMap((char, i) => [char, cloneChars[i]]);

  link.addEventListener("mouseenter", () => {
    gsap.to(pairs, {
      yPercent: -100,
      stagger: { amount: 0.2 },
      duration: 0.5,
      ease: "power3.out",
      overwrite: true,
    });
  });

  link.addEventListener("mouseleave", () => {
    gsap.to(pairs, {
      yPercent: 0,
      stagger: { amount: 0.2, from: "end" },
      duration: 0.5,
      ease: "power3.out",
      overwrite: true,
    });
  });
});
