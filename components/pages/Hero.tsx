"use client";

import Image from "next/image";
import { ArrowRight, HeartPulse } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import slide1 from "../../public/images/hero-bg3.jpg"

function Hero() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="hero"
        aria-labelledby="hero-title"
        className="relative isolate scroll-mt-24 overflow-hidden"
      >
        <div className="wrap mx-auto grid min-h-[calc(100svh-76px)] w-full grid-cols-1 items-center gap-12 relative z-20 pt-12 lg:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="relative z-10"
          >
            <h1
              id="hero-title"
              className="max-w-[13ch] text-balance text-[clamp(3.2rem,6.1vw,5.25rem)] font-semibold leading-[0.99] tracking-[-0.065em] text-white"
            >
              <span className="block">Better care,</span>
              <span className="mt-1 block text-primary">built around you.</span>
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-white sm:text-lg">
              From everyday wellness to specialist support, find thoughtful care
              and practical guidance for your health journey.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#our-expertise"
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(7,150,218,0.22)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#0276ae] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                Explore our services
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
              <a
                href="#health-insights"
                className="inline-flex min-h-12 items-center rounded-full px-3 text-sm font-semibold text-white transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                Read health insights
              </a>
            </div>
          </motion.div>

        </div>
        <div className="hero-inner"/>
        <div className="slider w-full h-full absolute top-0 left-0">
          <Image src={slide1} className="w-full h-full object-cover" alt=""/>
        </div>
      </section>
    </MotionConfig>
  );
}

export default Hero;
