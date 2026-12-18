"use client";

import { MotionConfig, motion } from "motion/react";

function Break() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="wrap relative m-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative z-20 m-auto flex flex-col lg:flex-row items-center justify-between gap-4 lg:p-16"
        >
          <h1 className="text-4xl font-black text-[#171b20]">
            Get One Step Ahead Of Disease
          </h1>
          <div className="max-w-[500px] text-[#5b6260]">
            <p>
              Discover how Identity Intelligence helps organizations build
              trusted identities, reduce risk, and make better identity
              decisions.
            </p>
          </div>
        </motion.div>
        <h1 className="sh">eDokita</h1>
      </div>
    </MotionConfig>
  );
}

export default Break;
