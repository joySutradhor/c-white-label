'use client';

import React from 'react';
import Image from 'next/image';

const legacyFeatures = [
  {
    icon: 'https://res.cloudinary.com/dshn2s0tc/image/upload/v1751276300/White%20L/Frame_89_czma7v.png',
    title: 'Search Engine Optimization',
    description: 'Turn your website from invisible to unstoppable with our SEO skills',
  },
  {
    icon: 'https://res.cloudinary.com/dshn2s0tc/image/upload/v1751276307/White%20L/Frame_89_1_oha2nk.png',
    title: 'Carefully Crafted',
    description: 'Because a well-orchestrated digital presence is never by accident',
  },
];

const Our_Legacy = () => {
  return (
    <section className="white-l-container flex flex-col-reverse lg:flex-row items-center justify-between gap-10 lg:gap-16 2xl:gap-14 py-12">
      
      {/* Left Content */}
      <div className="w-full lg:w-[48%] xl:w-[50%] 2xl:w-[50%] flex flex-col justify-center space-y-6 text-left max-w-full lg:max-w-[500px] xl:max-w-[550px] 2xl:max-w-none">
        <h2 className="heding">Our Legacy</h2>

        <p className="ptext">
          We're not just another digital agency. We're your go-to team for everything from killer marketing strategies to sleek web development.
          We've been transforming concepts into action and results—and more importantly, what doesn’t work.
          <br /><br />
          Our legacy blends creativity with strategy to help your brand stand out with purpose. We don’t just build flashy sites—we build real value.
          If you want a partner that’s passionate about your success, you're in the right place.
        </p>

        {/* Features List */}
        <div className="space-y-6 pt-6">
          {legacyFeatures.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-4"
            >
              <Image
                src={item.icon}
                alt={item.title}
                width={56}
                height={56}
                className="min-w-[48px] sm:min-w-[52px] lg:min-w-[56px] w-12 h-12 object-contain"
              />
              <div className="flex flex-col justify-center space-y-1">
                <h4 className="font-bold text-sm sm:text-base xl:text-lg text-gray-900">
                  {item.title}
                </h4>
                <p className="ptext">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Image */}
      <div className="w-full lg:w-[52%] xl:w-[50%] 2xl:w-[50%] flex justify-center">
        <Image
          src="https://res.cloudinary.com/dshn2s0tc/image/upload/v1751276283/White%20L/612d0a904a10960c831472ee9a53e43c7402e275_jcoi5c.png"
          alt="Team working"
          width={700}
          height={700}
          className="w-full h-[28rem] sm:h-[35rem] md:h-[26rem] lg:h-[40rem] xl:h-[36rem] 2xl:h-[39rem] object-cover rounded-2xl"
        />
      </div>
    </section>
  );
};

export default Our_Legacy;
