'use client'

import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const Risk_Free = () => {
  return (
    <section className='bg-[#E61F26] text-white px-4 py-10 sm:py-12 md:py-13 rounded-[10px] mt-[50px] xl:mt-[150px] 2xl:mt-[180px]'>
      <div className=' max-w-7xl mx-auto 2xl:max-w-[1600px] lg:px-5  flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-6'>
        {/* Left Text Section */}
        <div className='w-full text-center lg:text-left lg:space-y-2'>
          <h2 className='heding '>Risk-Free Pilot Run</h2>
          <p className='ptext '>
            Experience the ultimate peace of mind with our no-risk trial runs at
            the Best Digital Marketing agency. From social media marketing to
            advertising and Facebook/Google ads services, we dive deep into your
            needs, scope, and requirements, delivering hours of actual coding
            for web and app development. Get tangible proof of our excellence
            from day one!
          </p>
          <Link href="/Contact_Us">
            <button className='btn btn-primary3 mt-9'>Get a Quick Quote</button>
          </Link>
        </div>

        {/* Right Image Section */}
        <div className='w-full lg:w-1/2 flex justify-center lg:justify-end'>
          <Image
            src='https://res.cloudinary.com/dshn2s0tc/image/upload/v1751018116/White%20L/Group_797_nwlcns.png'
            alt='Shield Check Icon'
            width={300}
            height={300}
            className='object-contain w-[6rem] sm:w-[8rem] md:w-[10rem] lg:w-[10rem] xl:w-[12rem] 2xl:w-[14rem]'
          />
        </div>
      </div>
    </section>
  )
}

export default Risk_Free
