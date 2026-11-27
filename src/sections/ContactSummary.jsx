import { useRef } from "react";
import Marquee from "../components/Marquee";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const ContactSummary = () => {
  const containerRef = useRef(null);
  const items = [
    "Curiosité",
    "Précision",
    "Échange",
    "Créativité",
    "Exigence",
  ];
  const items2 = [
    "imaginons la suite",
    "imaginons la suite",
    "imaginons la suite",
    "imaginons la suite",
    "imaginons la suite",
  ];

  useGSAP(() => {
    gsap.to(containerRef.current, {
      scrollTrigger: {
        trigger: containerRef.current,
        start: "center center",
        end: "+=800 center",
        scrub: 0.5,
        pin: true,
        pinSpacing: true,
        markers: false,
      },
    });
  }, []);
  return (
    <section
      ref={containerRef}
      className="flex flex-col items-center justify-between min-h-screen gap-12 mt-16"
    >
      <Marquee items={items} />
      <div className="overflow-hidden px-4 text-center font-light leading-[1.15] contact-text-responsive sm:px-0">
        <p>
          « Créons des <br />
          <span className="font-normal">expériences</span>
          <br className="sm:hidden" />
          <span className="italic">qui comptent</span>
          <br className="sm:hidden" />
          <br className="hidden sm:block" />
          et donnons vie aux <span className="text-palette-deep">idées.</span> »
        </p>
      </div>
      <Marquee
        items={items2}
        reverse={true}
        className="text-palette-deep bg-transparent border-y-2"
        iconClassName="stroke-palette-mid stroke-2 text-primary"
        icon="material-symbols-light:square"
      />
    </section>
  );
};

export default ContactSummary;
