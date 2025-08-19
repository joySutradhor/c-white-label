'use client';

import React from 'react';
import Image from 'next/image';

const features = [
  {
    image: 'https://res.cloudinary.com/dshn2s0tc/image/upload/v1751266922/White%20L/Frame_twp5d2.png',
    title: 'Proven Marketing',
    description: 'Marketing that speaks louder than words—because results matter.',
  },
  {
    image: 'https://res.cloudinary.com/dshn2s0tc/image/upload/v1751266929/White%20L/Frame_1_ictvny.png',
    title: 'Brand Strategy',
    description: 'Good brands speak, but great brands have a voice. We help you find it.',
  },
  {
    image: 'https://res.cloudinary.com/dshn2s0tc/image/upload/v1751266937/White%20L/Frame_2_r9x6o3.png',
    title: 'Winning Design',
    description: 'Design + Strategy = Victory. That’s our winning formula at White L Agency.',
  },
];

const Crafting_Digital_Excellence = () => {
  return (
    <section className="white-l-container flex flex-col lg:flex-row items-center justify-between gap-10">
      
      {/* Left Image Section */}
      <div className="w-full lg:w-1/2 flex justify-center">
        <Image
          src="https://res.cloudinary.com/dshn2s0tc/image/upload/v1751266792/White%20L/995e72395a5e5b917223508a470daa132f9c3567_obw8ez.png"
          alt="Team working"
          width={800}
          height={800}
          className="w-full h-auto max-h-[600px] sm:max-h-[650px] md:max-h-[500px] lg:max-h-[600px] xl:max-h-[800px] 2xl:max-h-[850px] rounded-2xl object-cover"
        />
      </div>

      {/* Right Content */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center space-y-5 text-left lg:h-full lg:max-w-[90%]">
        <h2 className="heding">
          Crafting Digital Excellence
        </h2>

        <p className="ptext text-gray-600">
          Hey there! We’re your go-to digital wizards, here to supercharge your online game. Whether you're dreaming up a
          sleek new website or need some killer marketing strategies, we’ve got the skills and the vibe to make it happen.
          At White L Agency, we blend creativity with tech know-how to craft digital experiences that not only look amazing
          but get results. Let’s build something awesome together!
        </p>

        {/* Feature List */}
        <div className="space-y-4 pt-2">
          {features.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-3 sm:gap-4 lg:gap-3 xl:gap-5 2xl:gap-6"
            >
              <Image
                src={item.image}
                alt={item.title}
                width={32}
                height={32}
                className="object-contain w-[20px] h-[20px] sm:w-[24px] sm:h-[24px] lg:w-[22px] lg:h-[22px] xl:w-[30px] xl:h-[30px] 2xl:w-[36px] 2xl:h-[36px]"
              />
              <div>
                <h4 className="font-semibold text-sm sm:text-base lg:text-sm xl:text-lg 2xl:text-xl">
                  {item.title}
                </h4>
                <p className="text-gray-600 text-xs sm:text-sm lg:text-xs xl:text-sm 2xl:text-base">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};

export default Crafting_Digital_Excellence;
