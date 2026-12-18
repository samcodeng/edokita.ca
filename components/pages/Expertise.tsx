"use client";

import {
  Activity,
  ArrowUpRight,
  HeartPulse,
  ScanLine,
  Smartphone,
} from "lucide-react";
import { MotionConfig, motion } from "motion/react";

const services = [
  {
    name: "Lifestyle Medicine",
    description:
      "Achieve optimal health and well-being through personalized lifestyle interventions that support lasting change.",
    icon: HeartPulse,
  },
  {
    name: "e-Health",
    description:
      "Bridge the gap between traditional healthcare and modern technology with convenient, connected care.",
    icon: Smartphone,
  },
  {
    name: "Chronic Pain Relief",
    description:
      "Interventional pain management techniques help support your recovery and reduce persistent pain.",
    icon: Activity,
  },
  {
    name: "Laser Therapy",
    description:
      "Promote healing and pain relief with a safe, effective approach using advanced laser technology.",
    icon: ScanLine,
  },
];

function Expertise() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="our-expertise"
        aria-labelledby="expertise-title"
        className="mx-auto w-full wrap"
      >
        <div className="rounded-[15px] bg-primary-foreground px-5 py-12 sm:px-9 sm:py-16 lg:px-14 lg:py-[72px]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end"
          >
            <div className="max-w-2xl">
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary-foreground bg-white px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full bg-primary"
                />
                Care for every part of you
              </p>
              <h2
                id="expertise-title"
                className="text-balance text-[45px] font-bold leading-[1.08] tracking-[-0.06em]"
              >
                Our Expertise
              </h2>
              <p className="mt-5 max-w-xl text-pretty leading-relaxed text-[#5b6260] text-base">
                Call us to book your appointment today. Your trusted source for
                health and wellness.
              </p>
            </div>
            <a
              href="#get-started"
              className="inline-flex min-h-12 w-fit items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              Speak to our experts
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </motion.div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
            {services.map(({ name, description, icon: Icon }, index) => (
              <motion.article
                key={name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.1,
                  ease: "easeOut",
                }}
                className="group flex min-h-[270px] flex-col rounded-[24px] border border-[#e6efec] bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-[#b8e4d9] hover:shadow-[0_16px_40px_rgba(27,76,64,0.08)] sm:p-7"
              >
                <div className="flex items-start justify-between">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-primary-foreground text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <Icon
                      aria-hidden="true"
                      className="size-6"
                      strokeWidth={1.8}
                    />
                  </span>
                  <span className="pt-1 text-xs font-medium tracking-[0.08em] text-[#a2aaa7]">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-7 text-xl font-semibold tracking-[-0.04em]">
                  {name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#656d6a]">
                  {description}
                </p>
              </motion.article>
            ))}
          </div>
          <div className="w-full bg-primary-foreground">
            {/** FORM HERE */}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

export default Expertise;
