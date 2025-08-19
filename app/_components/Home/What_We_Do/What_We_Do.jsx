'use client';

import { FaCheck } from 'react-icons/fa';

const services = {
  'Front-End': [
    'Design to HTML Conversions',
    'Custom JavaScript Coding',
    'React Development',
    'Vue JS Development',
    'HTML Email Templates',
    'HTML5 Banners',
  ],
  'Website CMS': [
    'WordPress',
    'Joomla',
    'Drupal',
    'Shopify',
    'Magento',
    'Wix',
  ],
  'E-Commerce': [
    'Shopify',
    'WooCommerce',
    'BigCommerce',
    'Craft Commerce',
    'Squarespace',
    'Custom eCommerce',
  ],
  'Digital Marketing': [
    'Google Ads',
    'Branding',
    'Facebook Ads',
    'SEO',
    'Advertising',
    'Social Media Marketing',
  ],
};

export default function ServicesSection() {
  return (
    <section className="bg-[#f6f6f6] white-l-container py-16 group">
      <div className="w-full mx-auto">
        {/* Heading */}
        <h2 className="heding text-center">
          What We Can Do{' '}
          <span className="relative inline-block text-black">
            For You
            <span
              className="absolute left-0 -bottom-1 h-[3px] w-6 bg-red-600 transition-all duration-300 group-hover:w-full origin-left"
            />
          </span>
        </h2>
        <p className="text-center text-gray-600 text-sm sm:text-base max-w-3xl mx-auto mb-12">
          Let us handle the behind-the-scenes coding while you shine in the spotlight of success
          with our White L Solutions and Digital Marketing expertise!
        </p>

        {/* Service Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 px-2 sm:px-4">
          {Object.entries(services).map(([category, items]) => (
            <div key={category}>
              <h3 className="text-lg font-bold text-black mb-4">{category}</h3>
              <div className="bg-[#E1DFDF] rounded-md p-4 shadow-sm space-y-3 transform transition-transform duration-300 hover:scale-105">
                {items.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-sm text-black">
                    <span className="bg-[#E12026] text-white rounded-full p-[4px] mt-[2px] inline-block">
                      <FaCheck className="text-[8px]" />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
