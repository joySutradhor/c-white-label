"use client";
import React, { useState } from "react";
import Image from "next/image";

const tabs = [
  {
    id: 1,
    icon: "https://res.cloudinary.com/dshn2s0tc/image/upload/v1751283867/White%20L/Vector_2_ezj709.svg",
    label: "Web Health",
  },
  {
    id: 2,
    icon: "https://res.cloudinary.com/dshn2s0tc/image/upload/v1751283819/White%20L/Vector_lynxpv.svg",
    label: "Gender Equality",
  },
  {
    id: 3,
    icon: "https://res.cloudinary.com/dshn2s0tc/image/upload/v1751283831/White%20L/Vector_1_eklrdq.svg",
    label: "Education",
  },
  {
    id: 4,
    icon: "https://res.cloudinary.com/dshn2s0tc/image/upload/v1751283876/White%20L/Vector_3_lbzosv.svg",
    label: "Food",
  },
  {
    id: 5,
    icon: "https://res.cloudinary.com/dshn2s0tc/image/upload/v1751283819/White%20L/Vector_lynxpv.svg",
    label: "Gender Equality",
  },
];

const So_Why_Us = () => {
  const [activeTab, setActiveTab] = useState(1);

  return (
    <section className="white-l-container max-w-[1920px] mx-auto group">
      <div className="flex flex-col lg:flex-row items-center gap-10">
        {/* Left Side Image */}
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

        {/* Right Side Content */}
        <div className="w-full lg:w-1/2  lg:text-left">
          <h2 className="heding ">
            So, 
            <span className="relative">
              Why Us?{" "}
              <span className="absolute left-0 -bottom-1 h-[4px] w-0 bg-[#e12026] group-hover:w-full transition-all duration-300" />
            </span>
          </h2>
          <p className="ptext mt-4 font-ethos">
            Well, picture this: You've got big dreams for your business, but you
            need the right team to bring them to life. That's where we come in.
            As the best web development, digital marketing, and advertising
            agency in the game, we've got the skills, creativity, and experience
            to take your brand to the next level. With our dedication and
            pursuit of excellence, we consistently exceed expectations. Choose
            us for an exceptional experience that propels your brand forward.
          </p>

          {/* Tab Section */}
          <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-10">
            {tabs.map((tab) => (
              <div
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center rounded-full cursor-pointer transition-all duration-500 ease-in-out ${
                  activeTab === tab.id ? "bg-gray-100" : "bg-gray-100"
                }`}
              >
                <div
                  className={`w-[60px] h-[60px] flex items-center justify-center rounded-full transition-all duration-500 ease-in-out transform ${
                    activeTab === tab.id
                      ? "bg-red-600 scale-110"
                      : "bg-gray-200 scale-100"
                  }`}
                >
                  <img
                    src={tab.icon}
                    alt={tab.label}
                    className={`w-6 h-6 transition-all duration-300 ease-in-out ${
                      activeTab === tab.id ? "invert brightness-0" : ""
                    }`}
                  />
                </div>

                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    activeTab === tab.id
                      ? "max-w-xs opacity-100 ml-4 pr-4"
                      : "max-w-0 opacity-0"
                  }`}
                >
                  <span className="text-black text-[16px] font-medium whitespace-nowrap font-Urbanist">
                    {tab.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default So_Why_Us;
