'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { FaBars, FaTimes } from 'react-icons/fa'
import React from 'react'
import Slider from 'react-slick'
import './Banner.css'
import { usePathname } from 'next/navigation'

// Import slick styles
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

const Banner = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [showPopup, setShowPopup] = useState(false)

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/About_Us' },
    { label: 'Service', href: '/services' },
    { label: 'Our Work', href: '/our-work' },
    { label: 'Contact Us', href: '/Contact_Us' }
  ]

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    autoplay: true,
    autoplaySpeed: 3000
  }

  const sliderImages = [
    'https://res.cloudinary.com/dshn2s0tc/image/upload/v1751275227/White%20L/1619a860c19dc05fa9cfcb6b4cfac9f7932acb38_vzyx1e.png',
    'https://res.cloudinary.com/dshn2s0tc/image/upload/v1751275238/White%20L/bca08ca9ceb3151fded2846f348b438a9ac0b309_zurobu.jpg',
    'https://res.cloudinary.com/dshn2s0tc/image/upload/v1751114665/White%20L/81cab69533364a83d971baf231f1187f7468b01d_jdf8cn.jpg'
  ]
  const pathname = usePathname()

  return (
    <main>
      <header className='max-w-[1920px] mx-auto px-4 md:px-6 xl:px-[100px] bg-white shadow-md lg:shadow-none'>
        <div className='flex items-center justify-between  py-4'>
          {/* Logo */}
          <Link href='/' className='logo'>
            <Image
              src='https://res.cloudinary.com/dshn2s0tc/image/upload/v1751014454/White%20L/logo_dx8enr.png'
              width={140}
              height={40}
              alt='Logo'
              className='logo-image'
            />
          </Link>

          <div className='flex  items-center gap-x-10'>
            {/* Desktop Nav */}
            <nav className='hidden lg:flex  nav-links space-x-10 font-Urbanist'>
              {navItems.map((item, index) => {
                const isActive = pathname === item.href
                return (
                  <Link key={index} href={item.href} className='relative group'>
                    <span
                      className={`font-medium text-[16px] transition-colors pb-1 ${
                        isActive
                          ? 'text-[#E12026]'
                          : 'text-black  group-hover:text-[#E12026]'
                      }`}
                    >
                      {item.label}
                    </span>
                    <span
                      className={`absolute left-0 -bottom-0.5 h-[2px] bg-[#E12026] transition-all duration-300 ${
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </Link>
                )
              })}
            </nav>

            {/* Desktop Buttons */}
            <div className='hidden lg:flex items-center space-x-4'>
              <Link href='/Contact_Us' className='btn btn-primary'>
                Start A Conversation
              </Link>
              <button
                onClick={() => setShowPopup(true)}
                className='btn btn-secondary'
              >
                Get a Quote
              </button>
            </div>
          </div>

          {/* Hamburger Icon */}
          <button
            onClick={() => setMenuOpen(true)}
            className='lg:hidden text-[#E12026]'
          >
            <FaBars size={24} />
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <div
          className={`fixed top-0 left-0 h-full w-[100%] md:w-[90%] bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${
            menuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className='flex items-center justify-between p-4 border-b'>
            <Link href='/' className='logo'>
              <Image
                src='https://res.cloudinary.com/dshn2s0tc/image/upload/v1751014454/White%20L/logo_dx8enr.png'
                width={140}
                height={40}
                alt='Logo'
                className='logo-image'
              />
            </Link>
            <button
              onClick={() => setMenuOpen(false)}
              className='text-[#E12026]'
            >
              <FaTimes size={20} />
            </button>
          </div>

          <div className='flex flex-col gap-4 p-4'>
            {navItems.map((item, index) => (
              <Link
                key={index}
                href={item.href}
                onClick={() => setMenuOpen(false)}
              >
                <span className='text-[16px] text-gray-700 hover:text-[#E12026] transition'>
                  {item.label}
                </span>
              </Link>
            ))}

            <div className='pt-4 flex flex-col gap-2 w-full md:w-[50%]'>
              <Link href='/contact-us' className='btn btn-primary text-center'>
                Start A Conversation
              </Link>
              <button
                onClick={() => {
                  setMenuOpen(false)
                  setShowPopup(true)
                }}
                className='btn btn-secondary text-center'
              >
                Get a Quote
              </button>
            </div>
          </div>
        </div>

        {showPopup && (
          <div className='fixed inset-0 flex items-center justify-center bg-black/50 z-[60]'>
            <div className='bg-white p-6 rounded shadow-lg w-[90%] max-w-md relative'>
              <button
                onClick={() => setShowPopup(false)}
                className='absolute top-2 right-2 text-black hover:text-[#E12026] cursor-pointer'
              >
                <FaTimes size={18} />
              </button>
              <h2 className='text-xl font-bold mb-4'>Get a Quote</h2>
              <form className='mt-8 space-y-4'>
                <div>
                  <input
                    type='text'
                    id='name'
                    name='name'
                    className='w-full bg-[#00000008] border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-[#E12026]'
                    placeholder='Your Name'
                    required
                  />
                </div>
                <div>
                  <input
                    type='text'
                    id='companyName'
                    name='name'
                    className='w-full bg-[#00000008] border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-[#E12026]'
                    placeholder='Company Name'
                    required
                  />
                </div>
                <div>
                  <input
                    type='tel'
                    id='phone'
                    name='phone'
                    className='w-full bg-[#00000008] border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-[#E12026]'
                    placeholder='Phone Number'
                    required
                  />
                </div>

                <div>
                  <input
                    type='email'
                    id='email'
                    name='email'
                    className='w-full bg-[#00000008]  border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-[#E12026]'
                    placeholder='Your Email'
                    required
                  />
                </div>
                <div>
                  <textarea
                    id='message'
                    name='message'
                    rows='6'
                    className='w-full bg-[#00000008]  border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-[#E12026]'
                    placeholder='Type your message...'
                    required
                  ></textarea>
                </div>
                <button
                  type='submit'
                  className='bg-[#E12026] w-full text-white px-6 py-4 rounded hover:bg-[#e12027] transition cursor-pointer font-semibold'
                >
                  Send
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Backdrop */}
        {menuOpen && (
          <div
            className='fixed inset-0 bg-black/50 z-40'
            onClick={() => setMenuOpen(false)}
          />
        )}
      </header>

      <section className='relative max-w-[1920px] mx-auto'>
        <div className='banner-content my-[50px] md:text-center px-4 lg:px-0 flex flex-col items-center'>
          <h1 className='heding lg:max-w-4xl max-w-6xl mx-auto'>
            Tailored White Label Solutions <br className='hidden md:inline' />{' '}
            for Digital{' '}
            <span className='border-b-4 border-[#E12026]'>Success.</span>
          </h1>

          <p className='p-text font-ethos max-w-5xl mx-auto'>
            A top-tier Digital Marketing and Website Design Company serving as
            your reliable coding partner. We offer solutions to your business
            challenges and provide ongoing support for long-term success. From
            web development to digital advertising and social media marketing,
            we manage your projects, so you can focus on growing your business.
          </p>

          <div className='flex flex-col sm:flex-col md:flex-row items-center gap-4 w-full justify-center pt-8'>
            <Link
              href='/services'
              className='btn btn-secondary w-full md:w-auto text-center'
            >
             Our Services
            </Link>
            <Link
              href='/Contact_Us'
              className='btn btn-primary w-full md:w-auto text-center'
            >
              Get In Touch
            </Link>
          </div>
        </div>

        <div className='banner-slider md:px-10 xl:px-0 py-6 lg:max-w-[1140px] mx-auto z-50'>
          <Slider
            {...settings}
            className='custom-slick-dots overflow-hidden rounded-lg'
          >
            {sliderImages.map((item, index) => (
              <div key={index} className='slider-item px-2'>
                <div className='w-full h-[300px] md:h-[500px] lg:h-[600px] relative overflow-hidden rounded-lg border-8 border-[#D9D9D9B8] '>
                  <Image
                    src={item}
                    alt={`Slide ${index + 1}`}
                    fill
                    className='object-cover'
                    sizes='(max-width: 1140px) 100vw, 1140px'
                  />

                  <div className='absolute inset-0 bg-black/20 z-10'></div>
                </div>
              </div>
            ))}
          </Slider>
        </div>

        {/* decorated png */}
        <img
          src='https://res.cloudinary.com/dshn2s0tc/image/upload/v1751278906/White%20L/Frame_198_wcfhey.png'
          alt=''
          className='absolute top-130 sm:w-full xl:mx-w-[1920px] lg:top-150 xl:top-[45%] 2xl:top-[40%] left-1/2 -translate-x-1/2 -z-20 '
        />

        <img
          src='https://res.cloudinary.com/dshn2s0tc/image/upload/v1751276726/White%20L/Vector_23_hu4rln.png'
          alt=''
          className='absolute top-[58%] md:top-[27%] md:left-[15%] xl:top-[30%] xl:left-[30%]  w-[60px] md:w-[100px] -z-20'
        />

        <img
          src='https://res.cloudinary.com/dshn2s0tc/image/upload/v1751276718/White%20L/Frame_194_dskht0.png'
          alt=''
          className='absolute bottom-0 right-0 xl:-bottom-2 xl:right-35 2xl:right-35 w-[80px] lg:w-[130px] -z-20'
        />
      </section>
    </main>
  )
}

export default Banner
