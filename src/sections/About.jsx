import { useRef } from "react";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import { AnimatedTextLines } from "../components/AnimatedTextLines";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const About = () => {
  const text = `Je porte une attention particulière
    à l’accessibilité web et à l’expérience de chacun.`;
  const aboutText = `Je suis Thomas Ferreira, développeur web. Je m’intéresse à l’accessibilité web : concevoir des interfaces claires, navigables au clavier et utilisables par le plus grand nombre.

Ce portfolio est construit avec React et Tailwind CSS. J’y utilise GSAP pour animer les interfaces et Three.js avec React Three Fiber pour intégrer une scène 3D qui réagit au défilement. Les animations de la planète sont désactivées si le navigateur indique une préférence pour moins de mouvement.

Les visuels de boutiques présentés dans la section projets sont des concepts d’interface issus des ressources du projet.`;
  const imgRef = useRef(null);
  useGSAP(() => {
    gsap.to("#about", {
      scale: 0.95,
      scrollTrigger: {
        trigger: "#about",
        start: "bottom 80%",
        end: "bottom 20%",
        scrub: true,
        markers: false,
      },
      ease: "power1.inOut",
    });

    gsap.set(imgRef.current, {
      clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0% 100%)",
    });
    gsap.to(imgRef.current, {
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      duration: 2,
      ease: "power4.out",
      scrollTrigger: { trigger: imgRef.current },
    });
  }, []);
  return (
    <section id="about" className="min-h-screen bg-black rounded-b-4xl">
      <AnimatedHeaderSection
        subTitle={"Un peu plus sur mon approche"}
        title={"À propos"}
        text={text}
        textColor={"text-white"}
        withScrollTrigger={true}
      />
      <div className="flex flex-col items-center justify-between gap-10 px-6 pb-12 text-lg font-light tracking-wide text-white/60 sm:gap-16 sm:px-10 sm:pb-16 sm:text-xl md:text-2xl lg:flex-row lg:text-3xl">
        <img
          ref={imgRef}
          src="/images/man.jpg"
          alt="Portrait en noir et blanc"
          className="w-full max-w-md rounded-3xl object-cover"
        />
        <AnimatedTextLines text={aboutText} className={"w-full"} />
      </div>
    </section>
  );
};

export default About;
