'use client'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const toolsTop = [
  {
    name: 'Adobe',
    src: 'https://res.cloudinary.com/dshn2s0tc/image/upload/v1751456995/White%20L/Group_ub8uia.png'
  },
  {
    name: 'Asana',
    src: 'https://res.cloudinary.com/dshn2s0tc/image/upload/v1751457136/White%20L/2nd.png'
  },
  {
    name: 'Figma',
    src: 'https://res.cloudinary.com/dshn2s0tc/image/upload/v1751457194/White%20L/figma_k8vvhb.png'
  }
]

const toolsBottom = [
  {
    name: 'WordPress',
    src: 'https://res.cloudinary.com/dshn2s0tc/image/upload/v1751457236/White%20L/word_press_hgi69a.png'
  },
  {
    name: 'GitHub',
    src: 'https://res.cloudinary.com/dshn2s0tc/image/upload/v1751457283/White%20L/githubpng_agak72.png'
  },
  {
    name: 'Slack',
    src: 'https://res.cloudinary.com/dshn2s0tc/image/upload/v1751457291/White%20L/6th_sjzdki.png'
  }
]

export default function ToolSection () {
  return (
    <section className='bg-black white-l-container text-white rounded-xl px-4 py-10 sm:px-6 md:px-10 lg:px-16 lg:py-20 overflow-hidden relative'>
      <div className='max-w-7xl  mx-auto flex flex-col lg:flex-row items-start justify-between gap-10 relative z-10'>
        {/* Left Content */}
        <div className='w-full lg:w-1/2'>
          <h1 className='text-2xl sm:text-3xl md:text-4xl font-bold leading-snug mb-4'>
            Work & Collaborate With <br className='hidden sm:block' />
            The Tool Of Your Choice
          </h1>
          <p className='text-gray-300 text-sm sm:text-base mb-6 max-w-md leading-relaxed'>
            Now, you can take complete control over your projects with the
            flexibility to choose the tools and processes that best fit your
            agency. We value your time like our own. We will learn the tricks
            and build a working method shaped around you.
          </p>
          {/* <button className="bg-red-600 hover:bg-red-700 transition text-white px-5 py-2 rounded-md text-sm font-semibold">
            See More
          </button> */}
          <Link href="services">
            <button className='btn btn-primary3 mt-9'>See More</button>
          </Link>
        </div>

        {/* Right Marquee Section */}
        <div className='w-full lg:w-1/2 flex flex-col gap-6 overflow-hidden relative'>
          {/* Gradient Overlays
          <div className="absolute top-0 bottom-0 left-0 w-10 bg-gradient-to-r from-black/80 to-transparent z-20 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-10 bg-gradient-to-l from-black/80 to-transparent z-20 pointer-events-none" /> */}

          {/* Top Marquee */}
          <div className='flex gap-4 sm:gap-5 animate-marquee whitespace-nowrap'>
            {toolsTop.concat(toolsTop).map((tool, i) => (
              <div
                key={`top-${i}`}
                className='min-w-[100px] sm:min-w-[120px] md:min-w-[140px] h-[100px] sm:h-[120px] md:h-[140px] bg-white rounded-md flex items-center justify-center overflow-hidden shadow'
              >
                <Image
                  src={tool.src}
                  alt={tool.name}
                  width={60}
                  height={60}
                  className='object-contain'
                />
              </div>
            ))}
          </div>

          {/* Bottom Marquee */}
          <div className='flex gap-4 sm:gap-5 animate-marquee-reverse whitespace-nowrap'>
            {toolsBottom.concat(toolsBottom).map((tool, i) => (
              <div
                key={`bottom-${i}`}
                className='min-w-[100px] sm:min-w-[120px] md:min-w-[140px] h-[100px] sm:h-[120px] md:h-[140px] bg-white rounded-md flex items-center justify-center overflow-hidden shadow'
              >
                <Image
                  src={tool.src}
                  alt={tool.name}
                  width={60}
                  height={60}
                  className='object-contain'
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Marquee Animation */}
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @keyframes marquee-reverse {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }

        .animate-marquee {
          animation: marquee 20s linear infinite;
        }

        .animate-marquee-reverse {
          animation: marquee-reverse 20s linear infinite;
        }
      `}</style>
    </section>
  )
}
