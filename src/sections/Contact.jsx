import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import Marquee from "../components/Marquee";
import { socials } from "../constants";
import gsap from "gsap";

const Contact = () => {
  const sectionRef = useRef(null);
  const text = `Une idée, une collaboration ou simplement envie
d’échanger ? Retrouvez-moi sur mes réseaux ou par e-mail.`;
  const marqueeItems = ["Imaginons", "Créons", "Donnons vie aux idées"];

  useGSAP(
    () => {
      gsap.from(".social-link", {
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="flex min-h-[90svh] flex-col justify-between bg-palette-deep pb-6 text-palette-white"
    >
      <div>
        <AnimatedHeaderSection
          subTitle={"Parlons de votre prochain projet"}
          title={"Contact"}
          text={text}
          textColor={"text-palette-white"}
          withScrollTrigger
        />
        <div className="px-6 pb-10 sm:px-10 sm:pb-12">
          <div className="social-link max-w-3xl border-y border-palette-white/60 py-5 sm:py-6">
            <a
              href="mailto:thomfer06@gmail.com"
              className="inline-block min-h-11 text-lg transition-colors hover:text-palette-pale focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-palette-pale sm:text-xl"
            >
              thomfer06@gmail.com
            </a>
            <p className="mt-6 text-xs uppercase tracking-[0.3em] text-palette-white">
              Réseaux & profils
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-1 border border-palette-white/60 px-4 py-2 text-base transition-colors hover:border-palette-pale hover:text-palette-pale focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-palette-pale sm:text-lg"
                >
                  {social.name}
                  <span className="text-sm" aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Marquee items={marqueeItems} className="text-palette-white bg-transparent" />
      <p className="px-6 pt-6 text-xs text-palette-white sm:px-10">
        © {new Date().getFullYear()} Thomas Ferreira · Portfolio
      </p>
    </section>
  );
};

export default Contact;
