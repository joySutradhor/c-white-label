'use client';
import Image from 'next/image';

export default function OurClients() {
  return (
    <section className="bg-white  white-l-container text-center">
      <h2 className="text-4xl md:text-5xl font-extrabold mb-4">Our Clients</h2>
      <p className="max-w-2xl mx-auto text-sm text-gray-600 mb-12">
        Join our exclusive club of 1000+ digital agencies worldwide, from the bustling streets of the US to the charming corners of Ireland. We’ve got the secret sauce to skyrocket your agency’s success, so sit back, relax, and let’s make magic happen together!
      </p>

      {/* World Map Image only */}
      <div className="w-full max-w-6xl mx-auto">
        <Image
          src="https://res.cloudinary.com/dshn2s0tc/image/upload/v1751356635/250a0fbf383ff440ca6136eee0383424bdf4cf5d_fwbtph.png"
          alt="World Map"
          width={1200}
          height={600}
          className="w-full h-auto"
        />
      </div>
    </section>
  );
}
