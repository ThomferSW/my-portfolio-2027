import { useEffect, useRef, useState } from "react";
import { socials } from "../constants";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const sections = [
  ["home", "Accueil"],
  ["services", "Technologies"],
  ["about", "À propos"],
  ["work", "Projets"],
  ["contact", "Contact"],
];

const Navbar = () => {
  const navRef = useRef(null);
  const menuButtonRef = useRef(null);
  const linksRef = useRef([]);
  const socialRef = useRef(null);
  const topLineRef = useRef(null);
  const bottomLineRef = useRef(null);
  const menuTimeline = useRef(null);
  const iconTimeline = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [showButton, setShowButton] = useState(true);

  useGSAP(() => {
    gsap.set(navRef.current, { xPercent: 100 });
    gsap.set([linksRef.current, socialRef.current], { autoAlpha: 0, x: -20 });

    menuTimeline.current = gsap
      .timeline({ paused: true })
      .to(navRef.current, { xPercent: 0, duration: 0.8, ease: "power3.out" })
      .to(
        linksRef.current,
        { autoAlpha: 1, x: 0, stagger: 0.08, duration: 0.45 },
        "<"
      )
      .to(socialRef.current, { autoAlpha: 1, x: 0, duration: 0.4 }, "<+0.15");

    iconTimeline.current = gsap
      .timeline({ paused: true })
      .to(topLineRef.current, { rotate: 45, y: 3.3, duration: 0.25 })
      .to(bottomLineRef.current, { rotate: -45, y: -3.3, duration: 0.25 }, "<");
  }, []);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setShowButton(isOpen || currentScrollY <= lastScrollY || currentScrollY < 10);
      lastScrollY = currentScrollY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const focusTimer = window.setTimeout(() => {
      linksRef.current[0]?.querySelector("a")?.focus();
    }, 150);
    return () => window.clearTimeout(focusTimer);
  }, [isOpen]);

  const toggleMenu = () => {
    if (isOpen) {
      menuTimeline.current.reverse();
      iconTimeline.current.reverse();
    } else {
      menuTimeline.current.play();
      iconTimeline.current.play();
    }
    setIsOpen((open) => !open);
  };

  const closeMenu = () => {
    if (!isOpen) return;
    menuTimeline.current.reverse();
    iconTimeline.current.reverse();
    setIsOpen(false);
    menuButtonRef.current?.focus();
  };

  return (
    <>
      <nav
        ref={navRef}
        id="site-navigation"
        aria-label="Navigation principale"
        aria-hidden={!isOpen}
        inert={!isOpen}
        onKeyDown={(event) => {
          if (event.key === "Escape") closeMenu();
        }}
        className="fixed inset-y-0 right-0 z-40 flex w-full flex-col justify-between bg-palette-deep px-6 py-24 text-palette-white sm:px-10 md:w-1/2 md:py-28"
      >
        <div className="flex flex-col gap-1 text-3xl uppercase sm:text-6xl lg:text-7xl">
          {sections.map(([section, label], index) => (
            <div key={section} ref={(el) => (linksRef.current[index] = el)}>
              <a
                className="cursor-pointer transition-colors hover:text-palette-pale focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-palette-pale"
                href={`#${section}`}
                onClick={closeMenu}
              >
                {label}
              </a>
            </div>
          ))}
        </div>
        <div ref={socialRef}>
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-palette-white">
            Retrouvez-moi
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="text-sm uppercase tracking-wider transition-colors hover:text-palette-pale focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-palette-pale"
              >
                {social.name}
              </a>
            ))}
          </div>
        </div>
      </nav>
      <button
        ref={menuButtonRef}
        type="button"
        aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
        aria-expanded={isOpen}
        aria-controls="site-navigation"
        onClick={toggleMenu}
        className={`fixed right-4 top-4 z-50 flex h-14 w-14 flex-col items-center justify-center gap-1 rounded-full bg-palette-deep transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-palette-pale sm:right-8 sm:top-8 sm:h-16 sm:w-16 ${
          showButton ? "scale-100 opacity-100" : "pointer-events-none scale-0 opacity-0"
        }`}
      >
        <span ref={topLineRef} className="block h-0.5 w-7 origin-center bg-palette-white" />
        <span ref={bottomLineRef} className="block h-0.5 w-7 origin-center bg-palette-white" />
      </button>
    </>
  );
};

export default Navbar;
