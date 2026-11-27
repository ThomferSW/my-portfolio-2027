import { Icon } from "@iconify/react/dist/iconify.js";

const Marquee = ({
  items,
  className = "text-palette-white bg-palette-deep",
  icon = "mdi:star-four-points",
  iconClassName = "",
  reverse = false,
}) => (
  <div
    className={`flex h-20 w-full items-center overflow-hidden font-light uppercase md:h-[100px] marquee-text-responsive ${className}`}
  >
    <div
      className="flex w-max shrink-0 animate-marquee motion-reduce:animate-none"
      style={reverse ? { animationDirection: "reverse" } : undefined}
    >
      {[0, 1].map((copy) => (
        <div
          key={copy}
          className={`flex shrink-0 ${copy === 1 ? "motion-reduce:hidden" : ""}`}
          aria-hidden={copy === 1}
        >
          {items.map((text, index) => (
            <span
              key={`${copy}-${index}`}
              className="flex shrink-0 items-center gap-x-6 whitespace-nowrap px-6 sm:gap-x-10 sm:px-10 lg:gap-x-16 lg:px-16"
            >
              {text}
              <Icon icon={icon} className={iconClassName} aria-hidden="true" />
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);

export default Marquee;
