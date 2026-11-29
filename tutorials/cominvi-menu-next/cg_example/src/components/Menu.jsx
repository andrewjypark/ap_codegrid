"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";

gsap.registerPlugin(useGSAP, SplitText);

const menuCols = [
  [
    { label: "Index", href: "/" },
    { label: "Field Notes", href: "/field-notes" },
    { label: "Archive", href: "/archive" },
  ],
  [
    { label: "The Lab", href: "/lab" },
    { label: "Open Studio", href: "/open-studio" },
    { label: "Manifesto", href: "/manifesto" },
  ],
  [
    { label: "Dispatches", href: "/dispatches" },
    { label: "Collaborate", href: "/collaborate" },
    { label: "Say Hello", href: "/contact" },
  ],
];

export default function Menu({ children }) {
  const pageRef = useRef(null);
  const navLogoRef = useRef(null);
  const navTogglerRef = useRef(null);
  const linkRefs = useRef(menuCols.map(() => []));

  useGSAP(() => {
    const page = pageRef.current;
    const navLogo = navLogoRef.current;
    const navToggler = navTogglerRef.current;
    const isMobile = window.matchMedia("(max-width: 999px)");

    const lenis = new Lenis({ wrapper: page, content: page, autoRaf: true });

    const colWords = linkRefs.current.map((col) =>
      col.map(
        (link) =>
          SplitText.create(link, {
            type: "words",
            wordsClass: "word",
            mask: "words",
          }).words,
      ),
    );

    let isNavHidden = false;

    lenis.on("scroll", ({ direction }) => {
      const hide = direction === 1;
      if (hide === isNavHidden) return;
      isNavHidden = hide;

      gsap.to(navLogo, {
        x: hide ? -300 : 0,
        duration: 1.5,
        ease: "power3.out",
        overwrite: true,
      });
      gsap.to(navToggler, {
        x: hide ? 300 : 0,
        duration: 1,
        ease: "power3.out",
        overwrite: true,
      });
    });

    let isMenuOpen = false;
    let tl;

    const toggleMenu = () => {
      isMenuOpen = !isMenuOpen;
      navToggler.classList.toggle("open", isMenuOpen);
      isMenuOpen ? lenis.stop() : lenis.start();

      tl?.kill();
      tl = gsap.timeline();

      tl.to(page, {
        y: isMenuOpen ? (isMobile.matches ? "65svh" : "50svh") : 0,
        scale: isMenuOpen ? (isMobile.matches ? 0.85 : 0.95) : 1,
        borderRadius: isMenuOpen ? "20px" : "0px",
        duration: 1,
        ease: "power3.inOut",
      });

      colWords.forEach((col) => {
        col.forEach((words, i) => {
          tl.to(
            words,
            {
              y: isMenuOpen ? "0%" : "100%",
              duration: isMenuOpen ? 1 : 0.75,
              ease: "power3.out",
            },
            isMenuOpen ? 0.65 + i * 0.1 : 0.1,
          );
        });
      });
    };

    navToggler.addEventListener("click", toggleMenu);

    return () => {
      navToggler.removeEventListener("click", toggleMenu);
      lenis.destroy();
    };
  });

  return (
    <>
      <nav>
        <div className="nav-logo" ref={navLogoRef}>
          <Link href="/">
            <img src={`${process.env.NEXT_PUBLIC_BASE_PATH}/logo.svg`} alt="" />
          </Link>
        </div>
        <button className="nav-toggler" ref={navTogglerRef}>
          <span></span>
          <span></span>
        </button>
      </nav>

      <div className="menu">
        <div className="menu-container">
          {menuCols.map((col, c) => (
            <div className="menu-col" key={c}>
              {col.map(({ label, href }, i) => (
                <Link
                  href={href}
                  key={label}
                  ref={(el) => {
                    linkRefs.current[c][i] = el;
                  }}
                >
                  {label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="page" ref={pageRef}>
        {children}
      </div>
    </>
  );
}
