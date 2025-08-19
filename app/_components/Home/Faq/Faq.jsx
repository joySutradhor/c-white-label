'use client';

import React, { useState } from 'react';
import { FaAngleDown } from "react-icons/fa6";
import { motion } from 'framer-motion';

// Animation for underline
const underlineVariants = {
  initial: { width: 0, opacity: 0 },
  hover: { width: '100%', opacity: 1 },
};

export default function FAQ() {
  const [openSection, setOpenSection] = useState(0);

  const toggleSection = (index) => {
    setOpenSection(openSection === index ? null : index);
  };

  const faqData = [
    {
      title: 'What services does White L Agency provide?',
      content: 'White L Agency offers a comprehensive suite of digital marketing services including web development, website design, advertising, social media marketing, and more.',
    },
    {
      title: 'What sets White L Agency apart from other digital marketing agencies?',
      content: 'White L Agency stands out due to its tailored strategies, innovative approach, and dedicated support for clients.',
    },
    {
      title: 'Can White L Agency help with search engine optimization (SEO)?',
      content: 'Yes, White L Agency provides expert SEO services to improve your website’s visibility and ranking on search engines.',
    },
    {
      title: 'Can White L Agency help with both web development and website design?',
      content: 'Absolutely, White L Agency offers both web development and website design services to create functional and attractive websites.',
    },
    {
      title: 'How can social media marketing benefit my business?',
      content: 'Social media marketing can increase brand awareness, engage with your audience, and drive traffic to your website.',
    },
    {
      title: 'How does White L Agency measure the success of its campaigns?',
      content: 'White L Agency uses key performance indicators (KPIs) like traffic, conversion rates, and ROI to measure campaign success.',
    },
    {
      title: 'Is White L Agency experienced in working with small businesses?',
      content: 'Yes, White L Agency has extensive experience working with small businesses to help them grow and succeed.',
    },
    {
      title: 'Does White L Agency provide ongoing support and maintenance for websites?',
      content: 'Yes, White L Agency offers ongoing support and maintenance to ensure your website remains up-to-date and functional.',
    },
    {
      title: 'How can I get started with White L Agency?',
      content: 'To get started, contact White L Agency through their website or schedule a consultation to discuss your needs.',
    },
  ];

  return (
    <div className="bg-white text-black white-l-container ">
      <div className="mx-auto rounded-[100px] bg-white">
        <div className="text-center mb-6 sm:mb-8 md:mb-12">
          <h1 className="heding">FAQ</h1>
          <p className="ptext max-w-4xl mx-auto mt-4">
            Have some questions about our white-label development services and how we collaborate with other agencies? Here's a comprehensive list of questions we get asked often.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {faqData.map((faq, index) => (
            <div
              key={index}
              className="bg-[#F1F0F0] rounded-xl p-4 md:p-6 2xl:p-8 transition-all duration-300"
            >
              <div
                onClick={() => toggleSection(index)}
                role="button"
                aria-expanded={openSection === index}
                className="cursor-pointer"
              >
                <motion.div
                  whileHover="hover"
                  initial="initial"
                  animate="initial"
                  className="flex justify-between items-center"
                >
                  <motion.div
                    variants={{ initial: {}, hover: {} }}
                    className="relative inline-block"
                  >
                    <h3 className="font-semibold text-md sm:text-base md:text-lg lg:text-xl">
                      {faq.title}
                    </h3>
                    <motion.div
                      variants={underlineVariants}
                      transition={{ duration: 0.4, ease: 'easeInOut' }}
                      className="absolute left-0 -bottom-1 h-[2px] bg-red-500"
                    />
                  </motion.div>

                  <FaAngleDown
                    className={`transition-transform duration-300 text-base sm:text-lg md:text-xl ${
                      openSection === index ? 'rotate-180' : ''
                    }`}
                  />
                </motion.div>
              </div>

              {openSection === index && (
                <p className="ptext mt-2 lg:mt-3  2xl:mt-4">
                  {faq.content}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
