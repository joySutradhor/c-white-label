"use client";
import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaBars, FaTimes } from "react-icons/fa";
import { usePathname } from "next/navigation";

const Navbar = ({ heading, subHeading }) => {
  const navItems = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/About_Us" },
    { label: "Service", href: "/services" },
    { label: "Our Work", href: "/our-work" },
    { label: "Contact Us", href: "/Contact_Us" },
  ];

  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const [showPopup, setShowPopup] = useState(false);

  return (
    <main className="relative font-outfit ">
      <section className="w-full h-[600px] relative">
        <div
          className="w-full h-full bg-cover bg-center relative"
          style={{
            backgroundImage:
              "url('https://res.cloudinary.com/dshn2s0tc/image/upload/v1751356708/White%20L/6b0a4668f8a3fdac82c9ce2fbbfe585207e3af3d_d4nxmt.png')",
          }}
        >
          <div className="absolute inset-0 bg-black/40 z-0" />

          {/* Header */}
          <header className="w-full absolute top-0 left-0 z-50">
            <div className="max-w-[1920px] mx-auto px-4 md:px-6 xl:px-[100px] py-4 flex items-center justify-between">
              <Link href="/" className="w-[140px]">
                <Image
                  src="https://res.cloudinary.com/dshn2s0tc/image/upload/v1751361300/White%20L/Layer_1_gtywbr.png"
                  width={205}
                  height={0}
                  alt="Logo"
                />
              </Link>

              <nav className="hidden lg:flex nav-links space-x-10 font-Urbanist ">
                {navItems.map((item, index) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={index}
                      href={item.href}
                      className="relative group"
                    >
                      <span
                        className={`font-normal text-[16px] transition-colors pb-1 ${
                          isActive
                            ? "text-[#E12026]"
                            : "text-white group-hover:text-[#E12026]"
                        }`}
                      >
                        {item.label}
                      </span>
                      <span
                        className={`absolute left-0 -bottom-0.5 h-[1px] bg-[#E12026] transition-all duration-300 ${
                          isActive ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />
                    </Link>
                  );
                })}
              </nav>

              <div className="hidden lg:flex items-center space-x-4">
                <Link href="/Contact_Us" className="btn btn-primary2">
                  Start A Conversation
                </Link>
                <button onClick={()=> setShowPopup(true)} className="btn btn-secondary">
                  Get a Quote
                </button>
              </div>

              <button onClick={() => setMenuOpen(true)} className="lg:hidden">
                <FaBars size={24} className="text-[#E12026]" />
              </button>
            </div>

            <div
              className={`fixed top-0 left-0 h-full w-full md:w-[60%] bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out ${
                menuOpen ? "translate-x-0" : "-translate-x-full"
              }`}
            >
              <div className="flex items-center justify-between p-4 border-b">
                <Link href="/" className="logo">
                  <Image
                    src="https://res.cloudinary.com/dshn2s0tc/image/upload/v1751014454/White%20L/logo_dx8enr.png"
                    width={140}
                    height={40}
                    alt="Logo"
                  />
                </Link>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="text-[#E12026]"
                >
                  <FaTimes size={20} />
                </button>
              </div>

              <div className="flex flex-col gap-4 p-4">
                {navItems.map((item, index) => (
                  <Link
                    key={index}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                  >
                    <span className="text-[16px] text-gray-700 hover:text-[#E12026] transition">
                      {item.label}
                    </span>
                  </Link>
                ))}

                <div className="pt-4 flex flex-col gap-2 w-full md:w-[50%]">
                  <Link
                    href="/contact-us"
                    className="btn btn-primary text-center"
                  >
                    Start A Conversation
                  </Link>
                  <Link
                    href="/contact-us"
                    className="btn btn-secondary text-center"
                  >
                    Get a Quote
                  </Link>
                </div>
              </div>
            </div>

            {showPopup && (
              <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-[60]">
                <div className="bg-white p-6 rounded shadow-lg w-[90%] max-w-md relative">
                  <button
                    onClick={() => setShowPopup(false)}
                    className="absolute top-2 right-2 text-black hover:text-[#E12026] cursor-pointer"
                  >
                    <FaTimes size={18} />
                  </button>
                  <h2 className="text-xl font-bold mb-4">Get a Quote</h2>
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
                        id="CompanyName"
                        name="name"
                        className="w-full bg-[#00000008] border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-[#E12026]"
                        placeholder="Comapany Name"
                        required
                      />
                    </div>
                    <div>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        className="w-full bg-[#00000008] border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-[#E12026]"
                        placeholder="Phone Number"
                        required
                      />
                    </div>

                    <div>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="w-full bg-[#00000008]  border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-[#E12026]"
                        placeholder="Your Email"
                        required
                      />
                    </div>
                    <div>
                      <textarea
                        id="message"
                        name="message"
                        rows="6"
                        className="w-full bg-[#00000008]  border border-gray-300 rounded px-3 py-2 focus:outline-none focus:border-[#E12026]"
                        placeholder="Type your message..."
                        required
                      ></textarea>
                    </div>
                    <button
                      type="submit"
                      className="bg-[#E12026] w-full text-white px-6 py-4 rounded hover:bg-[#e12027] transition cursor-pointer font-semibold"
                    >
                      Send
                    </button>
                  </form>
                </div>
              </div>
            )}

            {menuOpen && (
              <div
                className="fixed inset-0 bg-black/50 z-40"
                onClick={() => setMenuOpen(false)}
              />
            )}
          </header>

          {/* Banner Content from Props */}
          <div className="max-w-[1920px] mx-auto px-6 md:px-20 relative z-10 top-4/5 lg:top-1/2 transform -translate-y-1/2 text-white">
            <h1 className="heding">{heading}</h1>
            <p className="mt-2 font-ethos text-base md:text-lg border-dashed border-[2px] border-[#F22A39] bg-[#26425F66] rounded-lg px-5 py-3 inline-block">
              {subHeading}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Navbar;
