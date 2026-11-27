import { useRef } from "react";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import { servicesData } from "../constants";
import { useMediaQuery } from "react-responsive";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
const Services = () => {
  const text = `Les outils utilisés dans ce portfolio :
    interface, animation et rendu 3D.`;
  const serviceRefs = useRef([]);
  const isDesktop = useMediaQuery({ minWidth: "48rem" }); //768px
  useGSAP(() => {
    serviceRefs.current.forEach((el) => {
      if (!el) return;

      gsap.from(el, {
        y: 200,
        scrollTrigger: {
          trigger: el,
          start: "top 80%",
        },
        duration: 1,
        ease: "circ.out",
      });
    });
  }, []);
  return (
    <section id="services" className="min-h-screen bg-palette-deep rounded-t-4xl">
      <AnimatedHeaderSection
        subTitle={"La boîte à outils de ce portfolio"}
        title={"Technologies"}
        text={text}
        textColor={"text-palette-white"}
        withScrollTrigger={true}
      />
      {servicesData.map((service, index) => (
        <div
          ref={(el) => (serviceRefs.current[index] = el)}
          key={index}
          className={`px-6 pt-6 pb-10 text-palette-white bg-palette-deep border-t-2 border-palette-white/60 sm:px-10 sm:pb-12 ${
            isDesktop ? "sticky" : "relative"
          }`}
          style={
            isDesktop
              ? {
                  top: `calc(10vh + ${index * 5}em)`,
                  marginBottom: `${(servicesData.length - index - 1) * 5}rem`,
                }
              : { top: 0 }
          }
        >
          <div className="flex items-center justify-between gap-4 font-light">
            <div className="flex flex-col gap-6">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl">{service.title}</h2>
              <p className="max-w-4xl text-lg leading-relaxed tracking-wide lg:text-xl text-palette-white text-pretty">
                {service.description}
              </p>
              <div className="flex flex-col gap-2 text-xl sm:gap-4 sm:text-2xl lg:text-3xl text-palette-white">
                {service.items.map((item, itemIndex) => (
                  <div key={`item-${index}-${itemIndex}`}>
                    <h3 className="flex items-baseline">
                      <span className="mr-4 shrink-0 text-sm text-palette-pale sm:mr-12 sm:text-lg">
                        0{itemIndex + 1}
                      </span>
                      {item.title}
                    </h3>
                    <p className="ml-12 text-sm text-palette-white sm:text-base">
                      {item.description}
                    </p>
                    {itemIndex < service.items.length - 1 && (
                      <div className="w-full h-px my-2 bg-palette-white/60" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Services;
