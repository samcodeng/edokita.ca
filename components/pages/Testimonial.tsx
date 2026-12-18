"use client";
import { ArrowUpRight, Quote } from "lucide-react";
import Image from "next/image";
import familyPhoto from "../../public/images/edokita-happy.png";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import t1 from "@/public/images/t1.jpg";
import t2 from "@/public/images/t2.jpg";
gsap.registerPlugin(useGSAP);
const testimonials = [
  {
    quote:
      "The whole process felt simple. I knew what to expect, and I never felt rushed.",
    name: "Sara Hujsen",
    detail: "Lagos",
    img: t1,
  },
  {
    quote:
      "Having someone explain my options in a way that made sense changed everything.",
    name: "Mike Tecla",
    detail: "EDokita community",
    img: t2,
  },
  {
    quote: "Approved testimonial copy will be added here.",
    name: "Sample testimonial 01",
    detail: "Placeholder attribution",
    initials: "01",
  },
  {
    quote: "Add an approved quote about the EDokita experience.",
    name: "Sample testimonial 02",
    detail: "Placeholder attribution",
    initials: "02",
  },
  {
    quote: "Replace this sample with feedback approved for publication.",
    name: "Sample testimonial 03",
    detail: "Placeholder attribution",
    initials: "03",
  },
];

function Testimonial() {
  const container = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const track = container.current?.querySelector(
          ".testimonial-scroll-track",
        );
        const testimonialSet = track?.firstElementChild;
        if (!track || !testimonialSet) return;

        gsap.to(track, {
          yPercent: -50,
          duration: Math.max(
            30,
            testimonialSet.getBoundingClientRect().height / 16,
          ),
          ease: "none",
          repeat: -1,
        });
      });
      return () => media.revert();
    },
    { scope: container },
  );

  return (
    <div ref={container} className="py-12">
      <section
        aria-labelledby="testimonial-title"
        className="relative isolate overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-36 top-0 -z-10 size-105 rounded-full bg-primary-foreground blur-3xl"
        />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#d6eee8] bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-primary"
              />
              Testimonials
            </p>
            <h2
              id="testimonial-title"
              className="text-balance text-[45px] font-bold leading-[1.04] tracking-[-0.065em] text-[#172d28]"
            >
              What People Say About <span className="text-primary">Us</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-base leading-relaxed text-[#5b6863] sm:text-lg">
              A little more listening. A little less wondering what comes next.
            </p>
          </div>

          <div className="mt-11 grid gap-5 lg:mt-14 lg:grid-cols-[1.45fr_0.8fr]">
            <div className="grid overflow-hidden rounded-[30px] bg-primary text-white shadow-[0_24px_70px_rgba(20,66,55,0.12)] sm:rounded-[36px] lg:min-h-[470px] lg:grid-cols-[1.08fr_0.92fr]">
              <div className="flex flex-col items-start p-7 sm:p-10 lg:p-11">
                <span className="mb-8 flex size-12 items-center justify-center rounded-2xl bg-white/10 text-primary-foreground">
                  <Quote
                    aria-hidden="true"
                    className="size-6"
                    fill="currentColor"
                  />
                </span>
                <blockquote className="max-w-xl text-pretty text-[clamp(1.45rem,2.4vw,2.1rem)] font-medium leading-[1.35] tracking-[-0.04em]">
                  “For the first time, I felt like my questions mattered. I left
                  knowing what to do next—and who to turn to for support.”
                </blockquote>
                <footer className="mt-auto flex items-center gap-3 pt-9">
                  <span
                    aria-hidden="true"
                    className="flex size-11 items-center justify-center rounded-full bg-white text-sm font-bold text-primary"
                  >
                    M
                  </span>
                  <div>
                    <p className="text-sm font-semibold">Mary Paulson</p>
                    <p className="mt-0.5 text-xs text-white/65">
                      Care that listens
                    </p>
                  </div>
                </footer>
              </div>
              <div className="relative min-h-[280px] overflow-hidden lg:min-h-full">
                <Image
                  src={familyPhoto}
                  alt="A family sharing a joyful moment together"
                  sizes="(min-width: 1024px) 34vw, 100vw"
                  className="absolute inset-0 size-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#123e36]/65 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#123e36]/30 lg:via-transparent lg:to-transparent"
                />
                <p className="absolute bottom-5 left-5 rounded-full border border-white/25 bg-black/20 px-4 py-2 text-xs font-medium text-white backdrop-blur-md sm:bottom-7 sm:left-7">
                  Here for every part of your health
                </p>
              </div>
            </div>

            <div className="relative h-[570px] overflow-hidden motion-reduce:h-auto motion-reduce:overflow-visible">
              <div className="testimonial-scroll-track flex flex-col will-change-transform">
                {Array.from({ length: 2 }, (_, groupIndex) => (
                  <div
                    key={groupIndex}
                    aria-hidden={groupIndex === 1}
                    className={`flex flex-col gap-5 pb-5 ${
                      groupIndex === 1 ? "motion-reduce:hidden" : ""
                    }`}
                  >
                    {testimonials.map(
                      ({ quote, name, detail, img, initials }) => (
                        <div
                          key={quote}
                          className="flex min-h-[220px] flex-col rounded-[26px] border border-[#e1ebe7] bg-white p-6 shadow-[0_12px_40px_rgba(27,76,64,0.04)] transition duration-200 sm:p-7"
                        >
                          <Quote
                            aria-hidden="true"
                            className="mb-5 size-5 text-primary"
                            fill="currentColor"
                          />
                          <blockquote className="text-pretty text-[17px] font-medium leading-relaxed tracking-[-0.025em] text-[#253b35]">
                            “{quote}”
                          </blockquote>
                          <footer className="mt-auto flex items-center justify-between gap-4 pt-6">
                            <div className="flex min-w-0 items-center gap-3">
                              {img ? (
                                <Image
                                  src={img}
                                  alt={`${name} portrait`}
                                  sizes="44px"
                                  className="size-11 shrink-0 rounded-full object-cover"
                                />
                              ) : (
                                <span
                                  aria-hidden="true"
                                  className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary-foreground text-xs font-semibold text-primary"
                                >
                                  {initials}
                                </span>
                              )}
                              <div>
                                <p className="text-sm font-semibold text-[#253b35]">
                                  {name}
                                </p>
                                <p className="mt-0.5 text-xs text-[#818c87]">
                                  {detail}
                                </p>
                              </div>
                            </div>
                            <ArrowUpRight
                              aria-hidden="true"
                              className="size-4 shrink-0 text-primary"
                            />
                          </footer>
                        </div>
                      ),
                    )}
                  </div>
                ))}
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 z-10 h-8 bg-gradient-to-b from-white to-transparent motion-reduce:hidden"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-8 bg-gradient-to-t from-white to-transparent motion-reduce:hidden"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Testimonial;
