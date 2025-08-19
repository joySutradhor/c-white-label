"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import "./Footer.css";
import {
  FaFacebookF,
  FaXTwitter,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa6";
const Footer = () => {
  const contactLinks = [
    { label: "Get a Quote", url: "/contact/quote" },
    { label: "Book a Call", url: "/contact/book-call" },
    { label: "Submit an Inquiry", url: "/contact/inquiry" },
    { label: "Start a Conversation", url: "/contact/chat" },
  ];
  const socialIcons = [
    { icon: FaFacebookF, url: "https://facebook.com" },
    { icon: FaXTwitter, url: "https://twitter.com" },
    { icon: FaYoutube, url: "https://youtube.com" },
    { icon: FaLinkedinIn, url: "https://linkedin.com" },
  ];
  const quickLinks = [
    { label: "Home", url: "/" },
    { label: "About Us", url: "/About_Us" },
    { label: "Service", url: "/services" },
    { label: "Our Work", url: "/our-work" },
    // { label: "For Agencies", url: "/agencies" },
  ];
  const services = [
    { label: "Branding", url: "/services/branding" },
    { label: "UX/UI Design", url: "/services/ui-ux" },
    { label: "Web Development", url: "/services/web-development" },
    { label: "Mobile Apps Development", url: "/services/mobile-apps" },
    { label: "Social Media Marketing", url: "/services/social-media" },
  ];

  return (
    <footer className="white-l-container max-w-[1920px] mx-auto font-outfit">
      <Link href="/" className="centerLink">
        <Image
          src="https://res.cloudinary.com/dshn2s0tc/image/upload/v1751014454/White%20L/logo_dx8enr.png"
          alt="Logo"
          width={205}
          height={52}
          className="footerLogo"
        />
      </Link>

      {/* footer-Grid */}
      <div className="footer_content">
        {/* get in touch with us */}
        <div>
          <h4 className="link_heding font-Urbanist">Get in Touch</h4>
          <ul className="footer_ul">
            {contactLinks.map((item, i) => (
              <li key={i}>
                <Link href={item.url} className="footer_li font-ethos">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="footer_ph font-ethos font-bold">Phone: +1 844 224 1228</p>
          <p className="footer_email font-ethos font-bold">Email: info@whitelabelagency.com</p>

          <div className="footer_social flex gap-6 items-center my-8">
            {socialIcons.map(({ icon: Icon, url }, i) => (
              <Link
                key={i}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-transform duration-200 hover:scale-110 text-[24px] text-gray-700 p-2 bg-[#00000013] shadow rounded-full"
              >
                <Icon />
              </Link>
            ))}
          </div>
        </div>

        {/* quick links */}
        <div className="quick-link">
          <h4 className="link_heding font-Urbanist">Quick Links</h4>
          <ul className="footer_ul">
            {quickLinks.map((item, i) => (
              <li key={i}>
                <Link href={item.url} className="footer_li font-ethos">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Our Services */}
        <div>
          <h4 className="link_heding font-Urbanist">Our Services</h4>
          <ul className="footer_ul">
            {services.map((item, i) => (
              <li key={i}>
                <Link href={item.url} className="footer_li font-ethos">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* our family section */}
        <div> 
          <h4 className="link_heding font-Urbanist">Our Family</h4>
          <p className="family_text font-ethos font-bold">
            White Label is a service Some of our other related products and
            services
          </p>
          <p className="label_text font-ethos">
            © Copyright 2025{" "}
            <Link
              href="https://whitelabelagency.com"
              className="underline"
              target="_blank"
            >
              whitelabelagency.com
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
