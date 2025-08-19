'use client';
import Image from 'next/image';

const testimonials = [
  {
    quote:
      'Exceptional service! The White L Agency team created a stunning website for my client, exceeding all expectations. I highly recommend their expertise!',
    name: 'Nazmul Islam',
    stars: 5,
  },
  {
    quote:
      'Impressive digital marketing results! This agency knows how to drive traffic and conversions. Their strategies have significantly boosted our online presence and sales.',
    name: 'Nazmul Islam',
    stars: 5,
  },
  {
    quote:
      'Top-notch social media marketing! The team at this agency is adept at crafting engaging content and managing campaigns that resonate with our audience. A game-changer for our brand!',
    name: 'Nazmul Islam',
    stars: 5,
  },
  {
    quote:
      'From concept to execution, they delivered targeted ad campaigns that generated tangible results. Trustworthy, reliable, and highly effective!',
    name: 'Nazmul Islam',
    stars: 5,
  },
  {
    quote:
      "A partner you can count on! Whether web development, digital marketing, or social media management, this agency goes above and beyond to ensure our success. Couldn't ask for better support!",
    name: 'Nazmul Islam',
    stars: 5,
  },
  {
    quote:
      'Working with this White L Agency has been a breeze. They communicate clearly, meet deadlines, and consistently deliver high-quality work.',
    name: 'Nazmul Islam',
    stars: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="white-l-container bg-white group">
      <h2 className="heding text-black  text-center">
        <span className="relative inline-block text-black after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[3px] after:w-6 after:bg-red-600 after:transition-all after:duration-300 group-hover:after:w-full">
          People
        </span>{' '}
        are talking
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.map((item, i) => (
          <div
            key={i}
            className="bg-[#f9f9f9] border border-gray-100 p-6 rounded-xl flex flex-col justify-between transition-shadow duration-300 hover:shadow-lg"
          >
            <div className="mb-4">
              <img
                src="https://res.cloudinary.com/dshn2s0tc/image/upload/v1751356866/Layer_1_se5lts.png"
                alt="quote icon"
                width={30}
                height={30}
                className="mb-3"
              />
              <p className="text-gray-700 text-sm">{item.quote}</p>
            </div>

            <div className="flex items-center mt-6">
              <Image
                src="https://res.cloudinary.com/dshn2s0tc/image/upload/v1751456406/White%20L/96eeab4adb19dd721e1e0549f8be7ebc5ffc3afb_v363u4.png"
                alt="Avatar"
                width={32}
                height={32}
                className="rounded-full"
              />
              <div className="ml-3">
                <div className="text-sm font-semibold text-black">{item.name}</div>
                <div className="text-yellow-500 text-sm">{'★'.repeat(item.stars)}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
