'use client';
import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BsArrowRight } from 'react-icons/bs';
import { Our_Recent_workItems } from '../Our_Recent_work/Our_Recent_Work';

// Animation
const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' },
  }),
  exit: { opacity: 0, y: 20, transition: { duration: 0.3 } },
};

const Our_Recent_work = () => {
  const trackRef = useRef(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showAll, setShowAll] = useState(false);

  const categories = ['All', 'UI/UX', 'Web development', 'Graphics design', 'Branding'];

  const filteredItems =
    selectedCategory === 'All'
      ? Our_Recent_workItems
      : Our_Recent_workItems.filter((item) => item.category === selectedCategory);

  const displayItems = showAll ? filteredItems : filteredItems.slice(0, 6);

  return (
    <div className="w-full text-center overflow-hidden relative bg-white">
      <div className="white-l-container">
        {/* Heading */}
        <div className="mb-10 inline-block">
          <h2 className="heding inline-block relative group">
            <span className="relative inline-block">
              Our Recent
              <span className="absolute left-0 top-16 bottom-0 h-[5px] w-0 bg-red-600 transition-all duration-500 group-hover:w-full rounded-full"></span>
            </span>{' '}
            Work
          </h2>
        </div>

        {/* Category Buttons */}
        <div className="flex lg:justify-center justify-start   mb-10 flex-wrap lg:gap-3 gap-0">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setSelectedCategory(category);
                setShowAll(false);
              }}
              className={`px-4 py-2 rounded-xl transition-all duration-200 whitespace-nowrap ptext  cursor-pointer ${
                selectedCategory === category
                  ? 'bg-red-600 text-white'
                  : 'bg-transparent text-black '
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Cards Section */}
        <motion.div
          key={selectedCategory}
          ref={trackRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="wait">
            {displayItems.map((item, index) => (
              <motion.div
                key={item.id || index}
                custom={index}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="w-full"
              >
                <motion.div
                  className="relative w-full h-[470px] sm:h-[500px] 2xl:h-[600px] rounded-2xl overflow-hidden shadow-md cursor-pointer group"
                >
                  <img
                    src={item.image}
                    alt={`Work ${index + 1}`}
                    className="w-full h-full object-cover rounded-2xl"
                  />

                  {/* Hover Section */}
                <div className="absolute bottom-4 left-4 right-4 border border-white/30 rounded-xl bg-[#3e3e3e]/80 backdrop-blur-3xl px-4 sm:px-6 py-4 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
  <div className="flex flex-col space-y-2 text-left">
    <p className="text-xl sm:text-2xl 2xl:text-3xl text-white font-bold leading-relaxed">
      {item.title}
    </p>
  </div>

                    <div className="w-11 h-11 sm:w-12 sm:h-12 2xl:w-14 2xl:h-14 rounded-4xl bg-white flex items-center justify-center">
                      <span className="text-2xl sm:text-3xl 2xl:text-4xl text-red-600  justify-center">
                        <BsArrowRight />
                      </span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View More / View Less */}
       {filteredItems.length > 6 && (
  <div className="mt-10 text-center pt-6 lg:pt-6">
    <button
      onClick={() => setShowAll(!showAll)}
      className="ptext px-6  cursor-pointer py-2 text-base 2xl:text-lg border border-red-600 text-red-600 rounded-xl bg-transparent hover:bg-red-600 hover:text-white transition-all duration-300"
    >
      {showAll ? 'View Less' : 'View More'}
    </button>
  </div>
)}

      </div>
    </div>
  );
};

export default Our_Recent_work;
