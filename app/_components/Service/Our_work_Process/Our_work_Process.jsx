'use client';

import Image from 'next/image';
import { motion, useAnimation } from 'framer-motion';
import { useEffect } from 'react';

export default function WorkProcess() {
  const steps = [
    {
      number: '1',
      title: 'Consultation',
      description: 'We start by understanding your business, goals, and challenges.',
    },
    {
      number: '2',
      title: 'Strategy Development',
      description: 'Our team creates a customized plan to achieve your objectives.',
    },
    {
      number: '3',
      title: 'Implementation',
      description: 'We bring the strategy to life through targeted marketing efforts and web development.',
    },
    {
      number: '4',
      title: 'Optimization',
      description: 'We continually monitor and optimize our efforts to ensure maximum effectiveness.',
    },
    {
      number: '5',
      title: 'Reporting',
      description: 'You’ll receive regular updates and detailed reports on the progress and results of our work.',
    },
  ];

  const controls = useAnimation();

  useEffect(() => {
    controls.start({ opacity: 1, y: 0, transition: { duration: 0.6 } });
  }, [controls]);

  return (
    <div className="white-l-container">
      <div className="flex flex-col-reverse md:flex-row md:items-center md:gap-10">
        {/* Left Image */}
        <div className="w-full md:w-2/5">
<div className="h-[480px] sm:h-[320px] md:h-[600px] lg:h-[400px] xl:h-[420px] 2xl:h-[450px] relative">
            <Image
              src="https://res.cloudinary.com/dshn2s0tc/image/upload/v1751360536/be9c49fe1b4607c387fa02424b8923b5d67224cd_exfkrv.png"
              alt="Process"
              fill
              className="rounded-lg object-contain"
            />
          </div>
        </div>

        {/* Right Content */}
        <motion.div
          className="w-full md:w-3/5 md:pl-12" // <-- Added left padding here
          initial={{ opacity: 0, y: 30 }}
          animate={controls}
        >
          <h2 className="text-3xl lg:text-4xl font-bold heding text-black mb-3">Our Work Process</h2>
          <div className="space-y-5 relative">
            {steps.map((step, index) => (
              <div key={index} className="flex items-start gap-4 relative">
                {index !== steps.length - 1 && (
                  <div className="absolute left-[13px] top-7 w-px h-full bg-red-200 z-0" />
                )}
                <div className="relative z-10">
                  <div
                    className={`min-w-[28px] min-h-[28px] w-7 h-7 flex items-center justify-center rounded-full border border-red-500 text-sm font-bold ${
                      step.number === '5' ? 'bg-red-600 text-white' : 'text-red-600 bg-white'
                    }`}
                  >
                    {step.number}
                  </div>
                </div>
                <p className="text-sm sm:text-base text-gray-800">
                  <span className="font-semibold text-black">{step.title}:</span>{' '}
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
