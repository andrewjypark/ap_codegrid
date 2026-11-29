import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

// Keeps data-viewport on <html> in sync with the window width.
import "ap-ds-storybook/styles/viewport-sync.js";


gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis();
lenis.on("scroll", ScrollTrigger.update);
gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0);

const cards = document.querySelectorAll(".spotlight-cards .card");
const totalCards = cards.length;
const transitions = totalCards - 1;
const segmentSize = 1 / transitions;

const cardYOffset = 10;
const cardScaleStep = 0.15;
const cardExitRotation = 20;
const cardExitZ = 350;
const isMobile = window.matchMedia("(max-width: 1000px)").matches;
const cardExitY = isMobile ? -420 : -200;
const cardParkedY = isMobile ? -480 : -250;

cards.forEach((card, i) => {
  gsap.set(card, {
    xPercent: -50,
    yPercent: -50 + i * cardYOffset,
    scale: 1 - i * cardScaleStep,
  });
});

ScrollTrigger.create({
  trigger: ".spotlight",
  start: "top top",
  end: `+=${window.innerHeight * 8}px`,
  pin: true,
  pinSpacing: true,
  scrub: 1,
  onUpdate: (self) => {
    const progress = self.progress;

    const activeCardIndex = Math.min(
      Math.floor(progress / segmentSize),
      transitions - 1,
    );
    const segProgress =
      (progress - activeCardIndex * segmentSize) / segmentSize;

    cards.forEach((card, i) => {
      if (i < activeCardIndex) {
        gsap.set(card, {
          yPercent: cardParkedY,
          rotation: cardExitRotation,
          z: cardExitZ,
        });
      } else if (i === activeCardIndex) {
        const exitProgress = gsap.parseEase("power2.in")(segProgress);
        gsap.set(card, {
          yPercent: gsap.utils.interpolate(-50, cardExitY, exitProgress),
          rotation: gsap.utils.interpolate(0, cardExitRotation, exitProgress),
          z: gsap.utils.interpolate(0, cardExitZ, exitProgress),
          scale: 1,
        });
      } else {
        const behindIndex = i - activeCardIndex;
        const delayedSeg = gsap.utils.clamp(0, 1, (segProgress - 0.3) / 0.7);
        const easedSeg = gsap.parseEase("back.out(2)")(delayedSeg);
        const currentYOffset = (behindIndex - easedSeg) * cardYOffset;
        const currentScale = 1 - (behindIndex - easedSeg) * cardScaleStep;

        gsap.set(card, {
          yPercent: -50 + currentYOffset,
          rotation: 0,
          z: 0,
          scale: currentScale,
        });
      }
    });
  },
});
