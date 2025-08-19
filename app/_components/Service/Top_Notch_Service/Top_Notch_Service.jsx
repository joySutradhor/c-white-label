'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FaCheck } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

export default function ServicesSection() {
  const [activeAccordion, setActiveAccordion] = useState('01. Front-End');

  const accordionTabs = {
    '01. Front-End': {
      description:
        'Our Animated Reels Videos Bring Your Ideas to Life with Stunning Visuals and Engaging Storytelling. Perfect for Capturing Attention and Increasing Engagement on Social Media.',
      list: [
        'Design to HTML Conversions',
        'Custom JavaScript Coding',
        'React Development',
        'Vue JS Development',
        'HTML Email Templates',
        'HTML5 Banners',
      ],
      image:
        'https://res.cloudinary.com/dshn2s0tc/image/upload/v1751360171/18ead793b0f4fbef65c5d4df7e526113c6f674e9_z7qcdv.png',
    },
    '02. Website CMS': {
      description:
        'We create custom CMS websites tailored to your business using WordPress, Webflow, and headless CMS like Strapi.',
      list: [
        'WordPress Development',
        'Webflow Design',
        'Strapi Headless CMS',
        'Content Architecture',
      ],
      image:
        'https://res.cloudinary.com/dshn2s0tc/image/upload/v1751360171/18ead793b0f4fbef65c5d4df7e526113c6f674e9_z7qcdv.png',
    },
    '03. E-Commerce': {
      description:
        'We build robust e-commerce platforms using Shopify, WooCommerce, and custom solutions to scale your business.',
      list: [
        'Shopify Store Setup',
        'WooCommerce Integration',
        'Payment Gateway Setup',
        'Product Page Optimization',
      ],
      image:
        'https://res.cloudinary.com/dshn2s0tc/image/upload/v1751360171/18ead793b0f4fbef65c5d4df7e526113c6f674e9_z7qcdv.png',
    },
    '04. Digital Marketing': {
      description:
        'Boost your brand visibility and ROI with SEO, social media marketing, and performance tracking.',
      list: [
        'SEO Campaigns',
        'Google & Meta Ads',
        'Email Marketing',
        'Conversion Tracking',
      ],
      image:
        'https://res.cloudinary.com/dshn2s0tc/image/upload/v1751360171/18ead793b0f4fbef65c5d4df7e526113c6f674e9_z7qcdv.png',
    },
  };

  return (
    <div className="white-l-container group">
      {/* Section Heading */}
      <div className="text-center heding mb-14">
        <h2>
          We Provide{' '}
          <span className="relative inline-block heding text-black">
            Top Notch Service
            <span className="block h-[3px] w-24 bg-red-600 transition-all duration-300 origin-left group-hover:w-full" />
          </span>
        </h2>

        <p className="ptext max-w-3xl mx-auto text-sm md:text-base lg:text-lg">
          Explore a world of creativity, strategy, and tech with our range of services, all aimed at
          boosting your brand. From eye-catching designs to smart strategies.
        </p>
      </div>

      {/* Accordion Section */}
      <div className="space-y-6">
        {Object.entries(accordionTabs).map(([key, content]) => {
          const isActive = activeAccordion === key;

          return (
            <motion.div
              key={key}
              layout
              className="border border-red-300 rounded-md bg-white overflow-hidden"
              transition={{ layout: { duration: 0.5, ease: 'easeInOut' } }}
            >
              {/* Accordion Header */}
              <div
                onClick={() => setActiveAccordion(isActive ? null : key)}
                className="cursor-pointer px-6 py-6 text-2xl lg:text-3xl font-bold flex justify-between items-center text-gray-900 hover:bg-gray-50"
              >
                <span>{key}</span>
                <span className="text-red-600 text-xl">
                  {isActive ? '−' : '+'}
                </span>
              </div>

              {/* Animated Content */}
              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    key="content"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="flex flex-col md:flex-row p-5 gap-8">
                      {/* Left Side */}
                      <div className="flex-1">
                        <p className="text-base text-gray-600 mb-4 lg:mr-20 lg:text-lg">
                          {content.description}
                        </p>

                        <ul className="space-y-3 text-base text-gray-800">
                          {content.list.map((item, index) => (
                            <li key={index} className="flex items-center">
                              <span className="bg-red-600 text-white w-6 h-6 flex items-center justify-center rounded-full mr-3 text-xs">
                                <FaCheck />
                              </span>
                              {item}
                            </li>
                          ))}
                        </ul>

                        <button className="mt-8 px-6 py-3 bg-red-600 text-white rounded-md text-sm lg:text-base hover:bg-red-700 transition">
                          Learn More
                        </button>
                      </div>

                      {/* Right Side Image */}
                      <div className="w-full sm:w-[300px] md:w-[350px] lg:w-[400px] h-[260px] sm:h-[300px] md:h-[360px] lg:h-[420px] relative">
                        <Image
                          src={content.image}
                          alt={`${key} Service`}
                          fill
                          className="rounded-md object-cover"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
