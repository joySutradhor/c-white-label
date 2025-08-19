'use client'

import Link from 'next/link'
import React from 'react'

const Lets_Get_Started = () => {
  return (
    <div className='bg-[#E12026] white-l-container  text-white text-center px-4 py-10 sm:py-12 md:py-12 lg:py-14 xl:py-18 rounded-[10px]'>
      <div className='max-w-5xl  mx-auto space-y-3'>
        <h1 className='heding'>Let's Get Started Now!</h1>

        <p className='ptext'>
          Harnessing years of expertise in delivering top-notch white-label
          services, we're primed to propel your business to new heights. Whether
          it's design, development, Ads runs or ongoing support, our web
          development and digital marketing agency has the prowess and
          proficiency to cater to your needs. Contact us today to discover the
          full potential of White L solutions and advertising Services.
        </p>

        <Link href="/Contact_Us">
          <button className='btn btn-primary2 text-center mt-6'>
            Start A Conversation
          </button>
        </Link>
      </div>
    </div>
  )
}

export default Lets_Get_Started
