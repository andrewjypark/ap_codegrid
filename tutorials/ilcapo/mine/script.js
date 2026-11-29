import gsap from "gsap";
import Lenis from "lenis";

// Keeps data-viewport on <html> in sync with the window width.
import "ap-ds-storybook/styles/viewport-sync.js";


const page = document.querySelector(".page");
const menu = document.querySelector(".menu");
const navToggler = document.querySelector(".nav-toggler");

const menuRevealer1 = document.querySelectorAll(".menu-revealer-1 > div");
const menuRevealer2 = document.querySelectorAll(".menu-revealer-2 > div");

const menuItems = document.querySelectorAll(".menu-item");
const menuItemMedia = document.querySelectorAll(".menu-item-media");
const menuItemIndex = document.querySelectorAll(".menu-item-index");
const menuItemCopy = document.querySelectorAll(".menu-item-copy");
const footerLogo = document.querySelector(".menu-footer-logo");

const lenisPage = new Lenis({ wrapper: page, content: page, autoRaf: true });
const lenisMenu = new Lenis({ wrapper: menu, content: menu, autoRaf: true });

let isMenuOpen = false;
let isMenuClosing = false;

const tl = gsap.timeline({
  paused: true,
  onReverseComplete: () => {
    isMenuClosing = false;
    lenisMenu.scrollTo(0, { immediate: true });
  },
});

navToggler.addEventListener("click", () => {
  if (isMenuClosing) return;

  isMenuOpen = !isMenuOpen;

  if (isMenuOpen) {
    tl.play();
    openItems();
  } else {
    isMenuClosing = true;
    gsap.set(menu, { pointerEvents: "none" });
    closeItems();
    tl.reverse();
  }
});

function openItems() {
  menuItems.forEach((item, i) => {
    const index = item.querySelector(".menu-item-index");
    const media = item.querySelector(".menu-item-media");
    const copy = item.querySelector(".menu-item-copy");

    const delay = 0.8 + i * 0.1;

    gsap.to(media, {
      clipPath: "polygon(100% 100%, 100% 0%, 0% 0%, 0% 100%)",
      duration: 1.25,
      delay,
      ease: "power3.inOut",
    });

    gsap.to(index, {
      clipPath: "polygon(0% 0%, 0% 100%, 100% 100%, 100% 0%)",
      duration: 0.5,
      delay: delay + 0.15,
      ease: "power3.inOut",
    });

    gsap.to(copy, {
      clipPath: "polygon(0% 0%, 0% 100%, 100% 100%, 100% 0%)",
      duration: 0.5,
      delay: delay + 0.2,
      ease: "power3.inOut",
    });
  });

  gsap.to(footerLogo, {
    clipPath: "polygon(100% 250%, 100% 0%, 0% 0%, 0% 100%)",
    duration: 0.5,
    delay: 0.8 + menuItems.length * 0.1,
    ease: "power3.inOut",
  });
}

function closeItems() {
  gsap.to(menuItemMedia, {
    clipPath: "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)",
    duration: 0.5,
    ease: "power3.inOut",
  });

  gsap.to([menuItemIndex, menuItemCopy], {
    clipPath: "polygon(0% 0%, 0% 100%, 0% 100%, 0% 0%)",
    duration: 0.5,
    ease: "power3.inOut",
  });

  gsap.to(footerLogo, {
    clipPath: "polygon(100% 0%, 100% 0%, 0% 0%, 0% 0%)",
    duration: 0.5,
    ease: "power3.inOut",
  });
}

tl.to(page, {
  scale: 0.8,
  duration: 1,
  ease: "power3.inOut",
});

tl.to(
  menuRevealer1,
  {
    clipPath: "polygon(100% 100%, 100% 0%, 0% 0%, 0% 100%)",
    backgroundColor: "black",
    duration: 0.75,
    ease: "power3.inOut",
  },
  "<0.125",
);

tl.to(
  menuRevealer2,
  {
    clipPath: "polygon(100% 100%, 100% 0%, 0% 0%, 0% 100%)",
    duration: 0.75,
    ease: "power3.inOut",
    onComplete: () => gsap.set(menu, { pointerEvents: "auto" }),
  },
  "<0.35",
);

tl.to(
  ".menu-logo",
  {
    clipPath: "polygon(100% 250%, 100% 0%, 0% 0%, 0% 100%)",
    duration: 0.5,
    ease: "power3.inOut",
  },
  "<0.65",
);
