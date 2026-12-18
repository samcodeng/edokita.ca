"use client";

import { ArrowUpRight, BookOpenText, HeartPulse, MoonStar } from "lucide-react";
import { MotionConfig, motion, type Variants } from "motion/react";

import blog1 from "@/public/images/blog1.jpg";
import blog2 from "@/public/images/blog2.jpg";
import blog3 from "@/public/images/blog3.jpg";
import Image from "next/image";

const reveal: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: {
    transition: { delayChildren: 0.08, staggerChildren: 0.12 },
  },
};

const insights = [
  {
    category: "Everyday habits",
    title: "Start with one small change",
    description:
      "Pick one thing that feels doable this week. Once it becomes part of your routine, you can decide what to try next.",
    readTime: "4 min read",
    icon: HeartPulse,
    accent: "bg-[#e9f8f4] text-primary",
    img: blog1,
  },
  {
    category: "Sleep",
    title: "Give yourself time to wind down",
    description:
      "A calmer bedtime routine and a regular sleep schedule may help. If sleep is still a struggle, talk with your clinician.",
    readTime: "5 min read",
    icon: MoonStar,
    accent: "bg-[#f1effb] text-[#7767b1]",
    img: blog2,
  },
  {
    category: "Pain support",
    title: "You don't have to figure it out alone",
    description:
      "Persistent pain can be complicated. Your care team can talk through different approaches and help you find what feels right for you.",
    readTime: "6 min read",
    icon: BookOpenText,
    accent: "bg-[#fff3e7] text-[#bf7540]",
    img: blog3,
  },
];

function Insights() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="bg-[#f8f7f7] py-12 mb-16">
        <div
          id="health-insights"
          aria-labelledby="insights-title"
          className="mx-auto wrap"
        >
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={reveal}
            className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end"
          >
            <div className="max-w-2xl">
              <h5 className="circ mb-4 ">
                <span></span> Our Insights
              </h5>
              <h2
                id="insights-title"
                className="text-balance text-[45px] font-bold leading-[1.08] tracking-[-0.06em]"
              >
                Everyday ideas for your health
              </h2>
              <p className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-[#5b6260]">
                Simple ideas for daily habits, better sleep, and getting support
                when you need it.
              </p>
            </div>
            <a
              href="#our-expertise"
              className="inline-flex min-h-12 w-fit items-center gap-2 rounded-full border border-[#dce7e3] px-5 text-sm font-semibold transition-colors hover:border-[#20b99b] hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              See how we can help
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={stagger}
            className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3"
          >
            {insights.map(
              ({
                category,
                title,
                description,
                readTime,
                icon: Icon,
                accent,
                img,
              }) => (
                <motion.article
                  key={title}
                  variants={reveal}
                  className="group flex min-h-[310px] flex-col rounded-[24px] border border-[#e6efec] bg-white p-6 pt-4 transition duration-200 hover:-translate-y-1 hover:border-[#b8e4d9] hover:shadow-[0_16px_40px_rgba(27,76,64,0.08)] sm:p-6 sm:pt-4"
                >
                  <div className="bg-primary-foreground h-[200px] w-full rounded-[24px] mb-4 flex items-center justify-center">
                    <small>IMAGE </small>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                      {category}
                    </p>
                    <span className="text-xs font-medium tracking-[0.08em] text-[#a2aaa7]">
                      {readTime}
                    </span>
                  </div>
                  <h3 className="mt-2 text-xl font-semibold leading-snug tracking-[-0.04em]">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#656d6a]">
                    {description}
                  </p>
                </motion.article>
              ),
            )}
          </motion.div>

          <p className="mt-6 text-xs leading-relaxed text-[#777f7c]">
            This is general information, not a substitute for advice from your
            clinician.
          </p>
        </div>
      </section>
    </MotionConfig>
  );
}

export default Insights;
