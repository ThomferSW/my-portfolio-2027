import { Icon } from "@iconify/react/dist/iconify.js";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import { projects } from "../constants";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const Works = () => {
  const overlayRefs = useRef([]);
  const previewRef = useRef(null);
  const moveX = useRef(null);
  const moveY = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(null);
  const text = `Une sélection de projets réalisés en stage, dans le cadre de travaux universitaires et de projets créatifs.`;

  useGSAP(() => {
    moveX.current = gsap.quickTo(previewRef.current, "x", {
      duration: 1.1,
      ease: "power3.out",
    });
    moveY.current = gsap.quickTo(previewRef.current, "y", {
      duration: 1.1,
      ease: "power3.out",
    });

    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.from(".project-row", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: { trigger: "#work", start: "top 75%" },
      });
    }
  }, []);

  const handleProjectEnter = (index, showPreview = true) => {
    if (window.innerWidth < 768) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const overlay = overlayRefs.current[index];
    if (overlay) {
      gsap.killTweensOf(overlay);
      if (reduceMotion) {
        gsap.set(overlay, { clipPath: "inset(0% 0 0)" });
      } else {
        gsap.fromTo(
          overlay,
          { clipPath: "inset(100% 0 0)" },
          { clipPath: "inset(0% 0 0)", duration: 0.25, ease: "power2.out" }
        );
      }
    }
    if (!projects[index].image || !showPreview || reduceMotion) {
      setCurrentIndex(null);
      gsap.set(previewRef.current, { autoAlpha: 0 });
      return;
    }
    setCurrentIndex(index);
    gsap.to(previewRef.current, {
      autoAlpha: 1,
      scale: 1,
      duration: 0.25,
      ease: "power2.out",
    });
  };

  const handleProjectLeave = (index) => {
    if (window.innerWidth < 768) return;
    setCurrentIndex(null);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const overlay = overlayRefs.current[index];
    if (overlay) {
      gsap.killTweensOf(overlay);
      if (reduceMotion) {
        gsap.set(overlay, { clipPath: "inset(100% 0 0)" });
      } else {
        gsap.to(overlay, {
          clipPath: "inset(100% 0 0)",
          duration: 0.2,
          ease: "power2.in",
        });
      }
    }
    gsap.set(previewRef.current, { autoAlpha: 0, scale: 0.96 });
  };

  const handleMouseMove = (event) => {
    if (
      window.innerWidth < 768 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;
    moveX.current(event.clientX + 24);
    moveY.current(event.clientY + 24);
  };

  return (
    <section id="work" className="flex min-h-screen flex-col">
      <AnimatedHeaderSection
        subTitle={"Sélection · Concepts & explorations"}
        title={"Projets"}
        text={text}
        textColor={"text-palette-deep"}
        withScrollTrigger
      />
      <div className="relative flex flex-col px-6 sm:px-10" onMouseMove={handleMouseMove}>
        {projects.map((project, index) => (
          <article
            key={project.id}
            tabIndex={0}
            aria-labelledby={`project-title-${project.id}`}
            className="project-row group relative flex flex-col gap-1 py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-palette-deep"
            onMouseEnter={() => handleProjectEnter(index)}
            onMouseLeave={() => handleProjectLeave(index)}
            onFocus={() => handleProjectEnter(index, false)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                handleProjectLeave(index);
              }
            }}
          >
            <div
              ref={(el) => {
                overlayRefs.current[index] = el;
              }}
              className="pointer-events-none absolute inset-0 hidden bg-palette-deep md:block"
              style={{ clipPath: "inset(100% 0 0)" }}
            />
            <div className="relative z-10 flex items-center justify-between gap-4 transition-all duration-300 md:group-hover:px-4 md:group-hover:text-palette-white md:group-focus:text-palette-white md:group-focus-within:text-palette-white">
              <div className="flex min-w-0 items-baseline gap-2 sm:gap-4">
                <span className="shrink-0 text-xs text-palette-deep md:group-hover:text-palette-white md:group-focus:text-palette-white md:group-focus-within:text-palette-white">
                  0{index + 1}
                </span>
                <h2 id={`project-title-${project.id}`} className="min-w-0 break-words text-lg leading-tight sm:text-2xl lg:text-3xl">
                  {project.name}
                </h2>
              </div>
              <Icon icon="lucide:arrow-up-right" className="size-5 shrink-0" />
            </div>
            <div className="relative z-10 h-px w-full bg-palette-deep transition-colors md:group-hover:bg-palette-white md:group-focus:bg-palette-white md:group-focus-within:bg-palette-white" />
            {project.period && (
              <span className="relative z-10 w-fit rounded-full bg-palette-pale px-3 py-1 text-xs text-palette-deep md:group-hover:ml-4 md:group-focus:ml-4 md:group-focus-within:ml-4">
                {project.period}
              </span>
            )}
            {project.organization && (
              <p className="relative z-10 mt-2 text-sm text-palette-deep md:group-hover:px-4 md:group-hover:text-palette-white md:group-focus:px-4 md:group-focus:text-palette-white md:group-focus-within:px-4 md:group-focus-within:text-palette-white">
                {project.organization}
              </p>
            )}
            {project.details ? (
              <ul className="relative z-10 mt-2 max-w-2xl list-disc space-y-1 pl-5 text-sm text-palette-deep md:group-hover:pl-9 md:group-hover:text-palette-white md:group-focus:pl-9 md:group-focus:text-palette-white md:group-focus-within:pl-9 md:group-focus-within:text-palette-white">
                {project.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            ) : (
              <p className="relative z-10 mt-2 max-w-2xl text-sm text-palette-deep md:group-hover:px-4 md:group-hover:text-palette-white md:group-focus:px-4 md:group-focus:text-palette-white md:group-focus-within:px-4 md:group-focus-within:text-palette-white">
                {project.description}
              </p>
            )}
            {project.videoUrl && (
              <a
                href={project.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 mt-3 inline-flex min-h-11 w-fit items-center gap-2 border border-palette-deep px-4 py-2 text-sm text-palette-deep transition-colors hover:bg-palette-pale hover:text-palette-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-palette-deep md:group-hover:border-palette-pale md:group-hover:text-palette-pale md:group-focus:border-palette-pale md:group-focus:text-palette-pale md:group-focus-within:border-palette-pale md:group-focus-within:text-palette-pale md:group-hover:hover:bg-palette-pale md:group-hover:hover:text-palette-deep md:group-focus-within:focus-visible:outline-palette-pale"
              >
                Voir la vidéo sur YouTube
                <span aria-hidden="true">↗</span>
              </a>
            )}
            {project.image && (
              <div className="relative mt-3 aspect-[4/3] overflow-hidden rounded-lg md:hidden">
                <img
                  src={project.image}
                  alt={`Aperçu du projet ${project.name}`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            )}
          </article>
        ))}
        <div
          ref={previewRef}
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-50 hidden w-[min(42vw,560px)] overflow-hidden border border-palette-white/20 shadow-2xl md:block"
          style={{ opacity: 0, visibility: "hidden", scale: 0.96 }}
        >
          {currentIndex !== null && projects[currentIndex].image && (
            <img
              src={projects[currentIndex].image}
              alt=""
              className="aspect-[4/3] w-full object-cover"
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default Works;
