import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import Marquee from "../components/Marquee";
import { socials } from "../constants";
import gsap from "gsap";

const Contact = () => {
  const sectionRef = useRef(null);
  const text = `Une idée, une collaboration ou simplement envie
d’échanger ? Retrouvez-moi sur mes réseaux.`;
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
      className="flex min-h-[90svh] flex-col justify-between bg-[#11110f] pb-6 text-[#eeeae2]"
    >
      <div>
        <AnimatedHeaderSection
          subTitle={"Parlons de votre prochain projet"}
          title={"Contact"}
          text={text}
          textColor={"text-white"}
          withScrollTrigger
        />
        <div className="flex flex-col gap-8 px-6 pb-12 sm:px-10 lg:flex-row lg:gap-16">
          <div className="social-link flex-1">
            <p className="text-xs uppercase tracking-[0.3em] text-white/45">
              Réseaux & profils
            </p>
            <div className="my-3 h-px bg-white/25" />
            <div className="flex flex-wrap gap-x-5 gap-y-3">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-lg transition-colors hover:text-[#c7a779] sm:text-xl"
                >
                  {social.name}
                  <span className="ml-1 text-sm" aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
          <div className="social-link flex-1 lg:text-right">
            <p className="text-xs uppercase tracking-[0.3em] text-white/45">
              Retrouvez mes profils
            </p>
            <div className="my-3 h-px bg-white/25" />
            <p className="text-lg sm:text-xl">
              GitHub · LinkedIn
            </p>
          </div>
        </div>
      </div>
      <Marquee items={marqueeItems} className="text-white bg-transparent" />
      <p className="px-6 pt-6 text-xs text-white/40 sm:px-10">
        © {new Date().getFullYear()} Thomas Ferreira · Portfolio
      </p>
    </section>
  );
};

export default Contact;
