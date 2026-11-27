import { Canvas } from "@react-three/fiber";
import { Planet } from "../components/Planet";
import { Environment, Float, Lightformer } from "@react-three/drei";
import { useMediaQuery } from "react-responsive";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
const Hero = () => {
  const isMobile = useMediaQuery({ maxWidth: 853 });
  const [reduceMotion, setReduceMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const heroCopyRef = useRef(null);
  const text = `Je suis Thomas Ferreira, développeur web. Je combine React,
GSAP et la 3D pour créer des expériences accessibles et interactives.`;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (event) => setReduceMotion(event.matches);
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useGSAP(() => {
    if (reduceMotion) return;
    gsap.to(heroCopyRef.current, {
      autoAlpha: 0,
      y: -40,
      scrollTrigger: {
        trigger: "#home",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.2,
      },
    });
  }, { dependencies: [reduceMotion], revertOnUpdate: true });

  return (
    <section
      id="home"
      className={`relative ${reduceMotion ? "h-[100svh]" : "h-[240svh]"}`}
    >
      <div className="sticky top-0 isolate flex h-[100svh] flex-col justify-end overflow-hidden">
        <div ref={heroCopyRef} className="relative z-10">
          <AnimatedHeaderSection
            subTitle={"React · GSAP · Three.js · Accessibilité"}
            title={"Thomas Ferreira"}
            headingLevel={1}
            text={text}
            textColor={"text-palette-deep"}
          />
        </div>
        <figure
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
        >
          <Canvas
            shadows
            camera={{ position: [0, 0, -10], fov: 17.5, near: 1, far: 20 }}
            dpr={isMobile ? [1, 1.5] : [1, 2]}
          >
            <ambientLight intensity={0.35} />
            <Float speed={reduceMotion ? 0 : 0.5}>
              <Planet
                scale={isMobile ? 0.56 : 0.8}
                position={isMobile ? [0, 0.6, 0] : [2.2, -0.4, 0]}
                scrollByX={isMobile ? 0.35 : 1}
                reduceMotion={reduceMotion}
              />
            </Float>
            <Environment resolution={isMobile ? 256 : 512}>
              <group rotation={[-Math.PI / 3, 4, 1]}>
                <Lightformer
                  form={"rect"}
                  intensity={3}
                  position={[0, 5, -9]}
                  scale={[10, 4, 1]}
                />
                <Lightformer
                  form={"rect"}
                  intensity={4}
                  position={[0, 3, 1]}
                  scale={[8, 1.5, 1]}
                />
                <Lightformer
                  form={"circle"}
                  intensity={1.5}
                  position={[-5, -1, -1]}
                  scale={6}
                />
                <Lightformer
                  form={"rect"}
                  intensity={3}
                  position={[10, 1, 0]}
                  scale={[3, 9, 1]}
                />
              </group>
            </Environment>
          </Canvas>
        </figure>
      </div>
    </section>
  );
};

export default Hero;
