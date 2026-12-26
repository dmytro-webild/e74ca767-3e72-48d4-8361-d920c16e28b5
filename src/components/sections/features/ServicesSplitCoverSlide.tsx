import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import JetexTitle from "@/components/kit/JetexTitle";
import ColorBlockReveal from "@/components/animation/ColorBlockReveal";
import { useKitMotion } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Offer = {
  serif?: string;
  title: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  href?: string;
  linkText?: string;
};

type ServicesSplitCoverSlideProps = {
  items?: Offer[];
  coverImageSrc?: string;
  coverImageAlt?: string;
  caption?: string;
  linkText?: string;
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_ITEMS: Offer[] = [
  { serif: "The", title: "Journey", description: "Terminals, routes and crews chosen for the way you travel.", href: "#", linkText: "Discover" },
  { serif: "The", title: "Lifestyle", description: "Villas, tables and events arranged before you land.", href: "#", linkText: "Discover" },
];

const columns = (count: number) => {
  if (count <= 1) return "lg:grid-cols-1";
  if (count === 2) return "lg:grid-cols-2";
  if (count === 3) return "lg:grid-cols-3";
  return "lg:grid-cols-4";
};

const ServicesSplitCoverSlide = ({
  items = DEFAULT_ITEMS,
  coverImageSrc,
  coverImageAlt = "",
  caption,
  linkText = "Discover",
  ariaLabel,
  className,
}: ServicesSplitCoverSlideProps) => {
  const coverRef = useRef<HTMLDivElement>(null);
  const splitRef = useRef<HTMLDivElement>(null);
  const [splitH, setSplitH] = useState(0);
  useEffect(() => {
    const node = splitRef.current;
    if (!node) return;
    const observer = new ResizeObserver(() => setSplitH(node.offsetHeight));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const offers = items.slice(0, 4);
  const count = offers.length;

  const { scrollYProgress: enter } = useScroll({ target: coverRef, offset: ["start end", "end end"] });
  const { scrollYProgress: leave } = useScroll({ target: coverRef, offset: ["end end", "end start"] });
  const imageY = useTransform(enter, [0, 1], reduce ? ["0%", "0%"] : ["-10%", "0%"]);
  const depth = useTransform(leave, [0, 1], reduce ? [60, 60] : [40, 80]);
  const bowHeight = useTransform(depth, (d) => `calc(${d}px * var(--bow-k))`);

  return (
    <section aria-label={ariaLabel ?? "Services"} data-scene className={cn("relative", className)}>
      <div
        ref={splitRef}
        style={{ top: `min(0px, 100svh - ${splitH}px)` }}
        className="sticky z-0 flex min-h-svh flex-col justify-center overflow-hidden bg-secondary text-secondary-foreground lg:h-svh">
        <div className="relative mx-auto w-[var(--container)] py-[clamp(3.5rem,7svh,5rem)]">
          <ul className={cn("grid grid-cols-1 gap-y-[clamp(2.75rem,6vw,4rem)]", count > 2 && "sm:grid-cols-2", columns(count), count > 1 && "lg:gap-x-0 lg:divide-x lg:divide-current/15")}>
            {offers.map((offer, i) => (
                <li key={offer.title} className={cn("flex min-w-0 flex-col items-start gap-[clamp(1.25rem,2.6svh,2rem)] text-left", count > 1 && "lg:px-[clamp(1.5rem,3.5vw,3.5rem)] lg:first:pl-0 lg:last:pr-0")}>
                  {offer.imageSrc && (
                    <ColorBlockReveal
                      src={offer.imageSrc}
                      alt={offer.imageAlt ?? ""}
                      direction="right"
                      colorClassName="bg-current"
                      delay={i * 0.12}
                      contentClassName="object-center"
                      className={cn("aspect-[16/10] w-full max-w-[30rem] shrink-0 overflow-hidden [clip-path:polygon(7%_0,100%_0,100%_100%,0_100%,0_11.2%)]", count === 2 && "lg:max-h-[34svh]", count > 2 && "lg:aspect-[4/3]")}
                    />
                  )}
                  <div className="flex w-full min-w-0 flex-col items-start [container-type:inline-size]">
                  <JetexTitle
                    as="h3"
                    serif={offer.serif}
                    heavy={offer.title}
                    serifFirst
                    delay={0.2 + i * 0.12}
                    className="w-full text-[length:min(var(--text-h2),10.2cqi)] leading-[0.94] [overflow-wrap:normal]"
                  />
                  {offer.description && (
                    <motion.p
                      initial={reduce ? false : { opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.6 }}
                      transition={{ duration: kit.base, ease: kit.ease, delay: 0.4 + i * 0.12 }}
                      className="mt-4 max-w-[34ch] text-pretty text-[length:var(--text-body)] leading-[1.5] opacity-75"
                    >
                      {offer.description}
                    </motion.p>
                  )}
                  {offer.href && (
                    <a href={offer.href} className="btn-link mt-5">
                      {offer.linkText ?? linkText}
                      <svg aria-hidden viewBox="0 0 12 12" className="size-3 fill-none stroke-current stroke-[1.5]">
                        <path d="M3 9 9 3M4 3h5v5" />
                      </svg>
                    </a>
                  )}
                  </div>
                </li>
            ))}
          </ul>
        </div>
      </div>
      {coverImageSrc && (
        <div ref={coverRef} className="relative z-10 h-svh [--bow-k:1.4] lg:[--bow-k:1]">
          <motion.div
            style={
              {
                "--bow": bowHeight,
                height: "calc(100% + var(--bow))",
                maskImage: "linear-gradient(#000, #000), radial-gradient(50% var(--bow) at 50% calc(100% - var(--bow)), #000 98%, transparent 100%)",
                maskSize: "100% calc(100% - var(--bow) + 1px), 100% 100%",
                maskRepeat: "no-repeat",
              } as unknown as MotionStyle
            }
            className="absolute inset-x-0 top-0 overflow-hidden"
          >
            <motion.div style={{ y: imageY }} className="absolute inset-x-0 top-0 h-[120%]">
              <Media src={coverImageSrc} alt={coverImageAlt} loading="lazy" decoding="async" className="size-full object-cover" />
            </motion.div>
            {caption && <div aria-hidden="true" className="absolute inset-0 bg-black/25" />}
          </motion.div>
          {caption && (
            <p className="absolute left-[var(--gutter)] top-[clamp(1.5rem,4vw,3rem)] text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-white">
              {caption}
            </p>
          )}
        </div>
      )}
    </section>
  );
};

export default ServicesSplitCoverSlide;
