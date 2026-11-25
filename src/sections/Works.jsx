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

    gsap.from(".project-row", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.12,
      ease: "power2.out",
      scrollTrigger: { trigger: "#work", start: "top 75%" },
    });
  }, []);

  const handleMouseEnter = (index) => {
    if (window.innerWidth < 768) return;
    const overlay = overlayRefs.current[index];
    if (overlay) {
      gsap.killTweensOf(overlay);
      gsap.fromTo(
        overlay,
        { clipPath: "inset(100% 0 0)" },
        { clipPath: "inset(0% 0 0)", duration: 0.25, ease: "power2.out" }
      );
    }
    if (!projects[index].image) {
      setCurrentIndex(null);
      gsap.to(previewRef.current, {
        autoAlpha: 0,
        duration: 0.2,
        ease: "power2.out",
      });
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

  const handleMouseLeave = (index) => {
    if (window.innerWidth < 768) return;
    setCurrentIndex(null);
    const overlay = overlayRefs.current[index];
    if (overlay) {
      gsap.killTweensOf(overlay);
      gsap.to(overlay, {
        clipPath: "inset(100% 0 0)",
        duration: 0.2,
        ease: "power2.in",
      });
    }
    gsap.to(previewRef.current, {
      autoAlpha: 0,
      scale: 0.96,
      duration: 0.25,
      ease: "power2.out",
    });
  };

  const handleMouseMove = (event) => {
    if (window.innerWidth < 768) return;
    moveX.current(event.clientX + 24);
    moveY.current(event.clientY + 24);
  };

  return (
    <section id="work" className="flex min-h-screen flex-col">
      <AnimatedHeaderSection
        subTitle={"Sélection · Concepts & explorations"}
        title={"Projets"}
        text={text}
        textColor={"text-black"}
        withScrollTrigger
      />
      <div className="relative flex flex-col px-6 sm:px-10" onMouseMove={handleMouseMove}>
        {projects.map((project, index) => (
          <article
            key={project.id}
            className="project-row group relative flex flex-col gap-1 py-5"
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={() => handleMouseLeave(index)}
          >
            <div
              ref={(el) => {
                overlayRefs.current[index] = el;
              }}
              className="pointer-events-none absolute inset-0 hidden bg-[#11110f] md:block"
              style={{ clipPath: "inset(100% 0 0)" }}
            />
            <div className="relative z-10 flex items-center justify-between gap-4 transition-all duration-300 md:group-hover:px-4 md:group-hover:text-[#eeeae2]">
              <div className="flex min-w-0 items-baseline gap-2 sm:gap-4">
                <span className="shrink-0 text-xs text-black/45 md:group-hover:text-white/45">
                  0{index + 1}
                </span>
                <h2 className="min-w-0 break-words text-lg leading-tight sm:text-2xl lg:text-3xl">
                  {project.name}
                </h2>
              </div>
              <Icon icon="lucide:arrow-up-right" className="size-5 shrink-0" />
            </div>
            <div className="relative z-10 h-px w-full bg-black/70 transition-colors md:group-hover:bg-white/50" />
            {project.period && (
              <span className="relative z-10 w-fit rounded-full bg-black/10 px-3 py-1 text-xs text-black/70 md:group-hover:ml-4 md:group-hover:bg-white/15 md:group-hover:text-white/80">
                {project.period}
              </span>
            )}
            {project.organization && (
              <p className="relative z-10 mt-2 text-sm text-black/70 md:group-hover:px-4 md:group-hover:text-white/75">
                {project.organization}
              </p>
            )}
            {project.details ? (
              <ul className="relative z-10 mt-2 max-w-2xl list-disc space-y-1 pl-5 text-sm text-black/60 md:group-hover:pl-9 md:group-hover:text-white/65">
                {project.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            ) : (
              <p className="relative z-10 mt-2 max-w-2xl text-sm text-black/60 md:group-hover:px-4 md:group-hover:text-white/65">
                {project.description}
              </p>
            )}
            {project.videoUrl && (
              <a
                href={project.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 mt-3 inline-flex min-h-11 w-fit items-center gap-2 border border-[#8e6e44] px-4 py-2 text-sm text-[#8e6e44] transition-colors hover:bg-[#c7a779] hover:text-[#11110f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c7a779] md:group-hover:border-[#c7a779] md:group-hover:text-[#c7a779] md:group-hover:hover:text-[#11110f]"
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
          className="pointer-events-none fixed left-0 top-0 z-50 hidden w-[min(42vw,560px)] overflow-hidden border border-white/20 shadow-2xl md:block"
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
