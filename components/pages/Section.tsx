"use client";

import { ArrowRight, ArrowUpRight, CircleCheck } from "lucide-react";
import img from "../../public/images/tech.jpg";
import img2 from "../../public/images/research.jpg";
import Image from "next/image";
import { MotionConfig, motion, type Variants } from "motion/react";

const reveal: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

function Section() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="wrap m-auto lg:my-20 grid grid-cols-1 items-center gap-10 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)] lg:gap-24 about">
        
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="py-2 lg:order-2"
        >
          <motion.h5
            variants={reveal}
            className="circ circ2 mb-4 bg-primary-foreground!"
          >
            <span></span> Why Choose Us
          </motion.h5>
          <motion.h2
            variants={reveal}
            id="video-title"
            className="max-w-lg text-balance text-[45px] font-bold leading-[1.12] tracking-[-0.06em]"
          >
            We Employ Latest Research Technology
          </motion.h2>
          <motion.p
            variants={reveal}
            className="mt-6 max-w-xl text-pretty text-base leading-relaxed tracking-tight text-[#494649] sm:text-[15px]"
          >
            Your well-being is our priority, and we are committed to delivering
            healthcare services that not only address your immediate needs but
            also empower you to lead a healthier and happier life
          </motion.p>
          <motion.p
            variants={reveal}
            className="mt-6 max-w-xl text-pretty text-base leading-relaxed tracking-tight text-[#494649] sm:text-[15px]"
          >
            we ensure that our patients receive the highest quality of care. Our
            team stays up-to-date with the latest advancements in medical
            research and practices, allowing us to offer evidence-based
            treatments and interventions.
          </motion.p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#get-started"
              className="inline-flex min-h-12 w-fit items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              Speak to our experts
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </motion.div>
        <motion.div className="grid grid-cols-2 gap-5 lg:order-1">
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
        </motion.div>
      </section>
    </MotionConfig>
  );
}

export default Section;
