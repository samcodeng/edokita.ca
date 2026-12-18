"use client";

import { CircleCheck } from "lucide-react";
import img from "../../public/images/edokita-family.png";
import Image from "next/image";
import { MotionConfig, motion, type Variants } from "motion/react";
import { ArrowRight, HeartPulse } from "lucide-react";
import img2 from "../../public/images/edok-2.jpg";

function WhyUs() {
  const reveal: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };
  return (
    <MotionConfig reducedMotion="user">
      <section className="wrap m-auto lg:my-20 grid grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:gap-24 about">
        
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="py-2"
        >
          <h5 className="circ circ2 mb-4 bg-primary-foreground!">
            <span></span> Why Choose Us
          </h5>

          <h2
            id="video-title"
            className="max-w-lg text-balance text-[45px] font-bold leading-[1.12] tracking-[-0.06em]"
          >
            Why People Trust Us
          </h2>
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed tracking-[-0.025em] text-[#494649] sm:text-[15px]">
            comprehensive and personalized healthcare solutions that cater to
            the unique needs of each individual. Whether you require preventive
            care, diagnostic services, or specialized treatments, we are here to
            support you on your journey to optimal health.
          </p>
          <ul className="mt-10 space-y-3.5 text-[15px] font-medium tracking-[-0.025em] sm:text-base">
            {[
              "High Quality services",
              "Unmatched Expertise",
              "Precise Result",
              "Qualified Staff",
            ].map((benefit, index) => (
              <motion.li
                key={benefit}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: 0.15 + index * 0.1,
                  ease: "easeOut",
                }}
                className="flex items-center gap-2.5"
              >
                <CircleCheck
                  aria-hidden="true"
                  className="size-[26px] shrink-0 text-primary"
                  strokeWidth={1.7}
                />
                <span>{benefit}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div className="grid grid-cols-2 gap-5 relative">
          <motion.div
            className="img-hold-a img-hold"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
          >
            <Image
              src={img2}
              alt="Why us"
              className="h-full w-full object-cover"
            />
          </motion.div>
          <motion.div
            className="img-hold"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
          >
            <Image
              src={img}
              alt="Why us"
              className="h-full w-full object-cover"
            />
          </motion.div>
          <div className="absolute bottom-5 left-10 flex items-center gap-3 rounded-2xl border border-white/60 bg-white/95 px-4 py-3 shadow-lg backdrop-blur sm:bottom-7 sm:left-7">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#e6f5fd] text-primary">
              <HeartPulse
                aria-hidden="true"
                className="size-5"
                strokeWidth={1.8}
              />
            </span>
            <span>
              <span className="block text-sm font-semibold text-[#1d3948]">
                A more human approach
              </span>
              <span className="mt-0.5 block text-xs text-[#5b6d77]">
                Care and guidance, every step
              </span>
            </span>
          </div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}

export default WhyUs;
