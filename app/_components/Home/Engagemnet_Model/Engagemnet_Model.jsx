'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Animation configs
const hoverEffect = {
  scale: 1.03,
  y: -6,
  boxShadow: '0px 12px 28px rgba(0, 0, 0, 0.1)',
  transition: {
    type: 'spring',
    stiffness: 400,
    damping: 10,
    mass: 0.2,
    duration: 0.2,
  },
};

const iconVariants = {
  initial: { scale: 1, opacity: 1 },
  hover: {
    scale: 1.15,
    opacity: 1,
    transition: { duration: 0.3, ease: 'easeOut' },
  },
};

const textVariants = {
  initial: { opacity: 0.9, y: 0 },
  hover: {
    opacity: 1,
    y: -2,
    transition: { duration: 0.3, ease: 'easeOut' },
  },
};

const Engagemnet_Model = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const cards = [
    {
      title: 'Per Project',
      description:
        'Embrace our per-project approach, ideal for ventures with defined objectives and a clear scope, ensuring seamless execution within budget and time constraints. Crafted for businesses seeking growth, we’re the ultimate choice among top website design and development agencies.',
    },
    {
      title: 'Semi Agile Approach',
      description:
        'For those with ongoing projects lacking defined goals, where scope shifts are expected, our team offers a semi-agile approach. Let us assist in setting up a customized strategy to meet your evolving needs, whether for Facebook/Meta and Google Ads or App development aimed at fostering business growth.',
    },
    {
      title: 'Dedicated Developer or Team',
      description:
        'Elevate your projects with a dedicated squad of developers or a whole dream team. Solely focused on your success and long-term digital experience. Expect nothing less than top-tier expertise, relentless dedication, and projects finished right on the dot!',
    },
  ];

  const redIcon =
    'https://res.cloudinary.com/dshn2s0tc/image/upload/v1751022135/White%20L/Vector_kn07rh.png';
  const whiteIcon =
    'https://res.cloudinary.com/dshn2s0tc/image/upload/v1751022974/White%20L/Vector_1_nakbxf.png';

  return (
    <div className="white-l-container">
      {/* Heading */}
      <div className="text-center mb-12">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="heding inline-block group relative"
        >
          <span className="relative inline-block">
            Engagement Models
            <span className="absolute left-0 top-19 w-0 h-[6px] bg-[#E61F26] transition-all duration-500 ease-in-out group-hover:w-full"></span>
          </span>{' '}
          <span>That Work</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
          className="ptext max-w-3xl mx-auto"
        >
          With our adaptable and results-driven strategies, we craft bespoke Digital Marketing and Social Media Marketing
          solutions that not only meet but exceed our clients’ expectations. Trusted by over 1000 agencies worldwide, our
          track record speaks volumes!
        </motion.p>
      </div>

      {/* Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card, index) => {
          const isCenter = index === 1;
          const isHovered = hoveredIndex === index;

          // ✅ New logic: 2nd card is red by default ONLY when not hovering other cards
          const shouldBeRed =
            isHovered || (hoveredIndex === null && isCenter);

          const bgColor = shouldBeRed
            ? 'bg-[#E61F26] text-white'
            : 'bg-[#F1F0F0] text-black';

          const hoverColor = 'hover:bg-[#E61F26] hover:text-white';

          const iconBgColor = shouldBeRed
            ? 'bg-white group-hover:bg-[#E61F26]'
            : 'bg-[#E61F26] group-hover:bg-white';

          const iconSrcDefault = shouldBeRed ? whiteIcon : redIcon;
          const iconSrcHover = shouldBeRed ? redIcon : whiteIcon;

          return (
            <motion.div
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              whileHover="hover"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                type: 'spring',
                stiffness: 100,
                damping: 15,
              }}
              className={`group rounded-xl p-6 transition-colors duration-600 ${bgColor} ${hoverColor}`}
              variants={hoverEffect}
            >
              <motion.div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm mb-4 transition-colors duration-300 ${iconBgColor}`}
                variants={iconVariants}
              >
                <img
                  src={iconSrcDefault}
                  alt={`${card.title} Icon`}
                  className="w-5 h-5 block group-hover:hidden transition-opacity duration-600"
                />
                <img
                  src={iconSrcHover}
                  alt={`${card.title} Icon`}
                  className="w-5 h-5 hidden group-hover:block transition-opacity duration-600"
                />
              </motion.div>

              <motion.h3
                className="text-lg sm:text-xl font-semibold mb-3"
                variants={textVariants}
              >
                {card.title}
              </motion.h3>
              <motion.p className="ptext leading-relaxed" variants={textVariants}>
                {card.description}
              </motion.p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Engagemnet_Model;
