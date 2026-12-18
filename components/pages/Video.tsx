"use client";

import { ArrowUpRight } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import Button from "../ui/Button";

function Video() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="w-full mt-12">
        <div className="video-container">
          <video
            src="/video/home.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="video"
          />
          <div className="content text-center">
            <motion.div
              className="m-auto max-w-[700px] pt-[120px] p-6"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <small className="small">Get a free consultancy today</small>

              <h1 className="text-[45px] font-bold leading-[1.12] tracking-[-0.06em] text-white">
                Discover the future of healthcare with our{" "}
                <span>innovative platform.</span>
              </h1>
              <p className="m-auto mt-4 p-6 max-w-[600px]">
                Helping you achieve optimal health and well-being through
                lifestyle interventions.
              </p>
              <div className="m-auto mt-10 flex flex-col items-center justify-center ">
                <Button label="Book a free consultation" type="btn-secondary" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}

export default Video;
