import React from "react";
import Image from "next/image";
import Link from "next/link";

const About_Us = () => {
  return (
    <section className="white-l-container">
      <div className="max-w-[1920] mx-auto flex flex-col-reverse lg:flex-row items-center gap-10">
        {/* Left Content */}
        <div className="w-full lg:w-1/2">
          <h2 className="heding">
            About Us
          </h2>
          <p className="ptext mb-[40px] font-ethos">
            Welcome to White L Agency, where creativity meets functionality!  We
            are known to be the top-notch Web Development, Digital Marketing and
            Advertising Agency around. Our team of experts is here to elevate
            your brand to new heights with cutting-edge web development,
            strategic digital marketing campaigns, and a captivating social
            media presence. Need to boost your online visibility? Look no
            further than our Facebook Ads Service Google Ads Service and
            stunning Websites Designs. Understanding the ever-evolving digital
            landscape, we'll ensure your ads reach the right audience at the
            right time, maximizing your ROI and staying miles ahead of your
            competition.So whether you're a small business looking to make a big
            impact or a seasoned corporation aiming to stay ahead of the curve,
            trust White L Agency to deliver results that speak volumes. Let's
            make magic happen together!
          </p>
          <Link
            href="/About_Us"
            className="btn btn-secondary w-full md:w-auto text-center"
          >
           Learn More
          </Link>
        </div>

        {/* Right Image */}
        <div className="w-full lg:w-1/2">
          <div className="w-full h-[250px] sm:h-[350px] md:h-[400px] lg:h-[450px] relative rounded-lg overflow-hidden shadow-md">
            <Image
              src="https://res.cloudinary.com/dshn2s0tc/image/upload/v1751275238/White%20L/bca08ca9ceb3151fded2846f348b438a9ac0b309_zurobu.jpg"
              alt="About Us"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About_Us;
