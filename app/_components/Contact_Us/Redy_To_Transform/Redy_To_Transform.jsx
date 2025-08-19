import React from "react";
import Link from "next/link";
import { MdCall, MdEmail, MdLocationOn } from "react-icons/md";
import { FaFacebook, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const Redy_To_Transform = () => {
  const socialLinks = [
    {
      name: "Facebook",
      href: "https://www.facebook.com",
      icon: <FaFacebook />,
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com",
      icon: <FaInstagram />,
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com",
      icon: <FaLinkedinIn />,
    },
    {
      name: "X (Twitter)",
      href: "https://www.twitter.com",
      icon: <FaXTwitter />,
    },
  ];

  return (
    <section className="white-l-container w-full max-w-[1920px] mx-auto">
      <div className="text-left lg:text-center">
        <h1 className="heding">
          Ready to Transform Your <br className="hidden md:inline" />
          <span className="border-b-4 border-[#E12026]">Digital Presence?</span>
        </h1>
        <p className="ptext lg:w-3xl mx-auto">
          Partner with White L Agency to elevate your brand and achieve your
          business goals. Contact us today to schedule a consultation and take
          the first step towards digital success.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-[50px] lg:gap-[100px] mt-[50px] lg:mt-[100px]">
        {/* left */}
        <div className="w-full lg:w-1/2 h-[400px] lg:h-[702px]">
          <iframe
            title="Google Map"
            src="https://www.google.com/maps?q=Mirpur-10,+Dhaka&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        {/* right */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center">
          <h2 className="text-[30px] font-medium font-Urbanist mb-4">Get in Touch</h2>
          <ul className="space-y-3 text-lg">
            <li className="flex items-center gap-3">
              <MdCall size={24} className="text-[#E12026]" />
              <Link href="tel:+8801315890302" className="font-normal font-ethos text-[20px]">
                +8801315890302
              </Link>
            </li>
            <li className="flex items-center gap-3">
              <MdEmail size={24} className="text-[#E12026]" />
              <Link href="mailto:admin145@gmail.com" className="font-normal font-ethos text-[20px]">
                admin145@gmail.com
              </Link>
            </li>
            <li className="flex items-center gap-3">
              <MdLocationOn size={24} className="text-[#E12026]" />
              <Link href="https://goo.gl/maps/xyz" target="_blank" className="font-normal font-ethos text-[20px]">
                Mirpur-10, Dhaka
              </Link>
            </li>
          </ul>

          <div className="flex gap-6 items-center my-8 ">
            {socialLinks.map(({ name, href, icon }) => (
              <Link
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform duration-200 hover:scale-110 text-[24px] text-gray-700 p-2 bg-[#00000013] shadow  rounded-full"
              >
                {icon}
              </Link>
            ))}
          </div>

          {/* Contact Form */}
          <form className="mt-8 space-y-4">
            <div>
              <input
                type="text"
                id="name"
                name="name"
                className="w-full bg-[#00000008] border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-[#E12026]"
                placeholder="Your Name"
                required
              />
            </div>
            <div>
              <input
                type="text"
                id="companyName"
                name="name"
                className="w-full bg-[#00000008] border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-[#E12026]"
                placeholder="Company Name"
                required
              />
            </div>
            <div>
              <input
                type="email"
                id="email"
                name="email"
                className="w-full bg-[#00000008] border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-[#E12026]"
                placeholder="Your Email"
                required
              />
            </div>
            <div>
              <textarea
                id="message"
                name="message"
                rows="6"
                className="w-full bg-[#00000008] border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-[#E12026]"
                placeholder="Type your message..."
                required
              ></textarea>
            </div>
            <button
              type="submit"
              className="bg-[#E12026] font-Urbanist w-full text-white px-6 py-4 rounded hover:bg-[#e12027] transition cursor-pointer font-semibold"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Redy_To_Transform;
