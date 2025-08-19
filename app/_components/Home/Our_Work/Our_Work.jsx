"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, useAnimation, useMotionValue } from "framer-motion";
import { workItems } from "./Our_Work_Data";

export default function OurWork({
  showHeading = true,
  headingText = "Our Work",
}) {
  const trackRef = useRef(null);
  const controls = useAnimation();
  const x = useMotionValue(0);
  const [isAnimating, setIsAnimating] = useState(true);

  // Generate a large pool of items by cloning
  const getClonedItems = () =>
    [...Array(3)].flatMap(() => [...Array(20)].flatMap(() => workItems));

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const itemWidth = track.children[0]?.offsetWidth + 24 || 320;
    const loopSize = itemWidth * getClonedItems().length;
    const min = -loopSize * 0.67;
    const max = -loopSize * 0.33;

    x.set(-loopSize / 3);

    let animationFrameId;
    const animateLoop = async () => {
      if (!isAnimating) return;

      await controls.start({
        x: x.get() - 1,
        transition: { duration: 0.01, ease: "linear" },
      });

      if (x.get() <= min) {
        await controls.start({ x: max, transition: { duration: 0 } });
      }

      if (isAnimating) {
        animationFrameId = requestAnimationFrame(animateLoop);
      }
    };

    animationFrameId = requestAnimationFrame(animateLoop);

    return () => {
      cancelAnimationFrame(animationFrameId);
      controls.stop();
    };
  }, [controls, x, isAnimating]);

  return (
    <main className="px-4 md:px-6 xl:px-[100px] mt-[50px] xl:mt-[120px] 2xl:mt-[150px]">
      {showHeading && (
        <div className="text-center">
          <h2 className="heding mb-16">{headingText}</h2>
        </div>
      )}

      <div className="rounded-3xl">
        <motion.div className="w-full overflow-hidden rounded-3xl">
          <motion.div
            ref={trackRef}
            className="flex gap-6 py-2 w-max"
            style={{ x }}
            animate={controls}
          >
            {getClonedItems().map((item, index) => (
              <div key={index} className="overflow-visible">
                <motion.div
                  className="relative w-[280px] sm:w-[300px] md:w-[320px] lg:w-[calc(100vw/3.6)] xl:w-[calc(100vw/3.8)] h-[440px] flex-shrink-0 rounded-2xl overflow-hidden shadow-xl cursor-pointer will-change-transform"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.5 }}
                  style={{ transformOrigin: "center" }}
                >
                  <img
                    src={item.image}
                    alt={`Work ${index + 1}`}
                    className="w-full h-full object-cover rounded-2xl"
                  />

                  {item.title && (
                    <motion.div
                      className="absolute inset-0 flex items-end p-6 text-white bg-gradient-to-t from-black/60 via-black/10 to-transparent rounded-2xl"
                      initial={{ opacity: 0, y: 30 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                    >
                      <div className="w-full flex justify-between items-center">
                        <span className="text-base sm:text-lg font-semibold">
                          {item.title}
                        </span>
                        <span className="text-xl">→</span>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}
