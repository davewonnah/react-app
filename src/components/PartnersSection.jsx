import React from 'react';
import FoundationLogo from '../assets/images/partners/smiling-kids.jpg';
import OrangeLogo from '../assets/images/logo/Orange.jpg';

const PartnersSection = () => (
  <div className="bg-white py-16">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800 inline-flex items-center gap-3">
          Inspiring generosity with
          <span className="inline-flex items-center gap-2">
            <img src={OrangeLogo} alt="Foundation mark" className="w-12 h-12 rounded object-cover" />
            <span>Foundation</span>
          </span>
        </h2>
      </div>

      <div className="relative rounded-lg overflow-hidden shadow-xl">
        <div className="aspect-video bg-gradient-to-br from-yellow-100 via-orange-50 to-yellow-100 p-1">
          <div className="h-full flex items-center justify-center text-gray-400 text-xl">
            <img src={FoundationLogo} alt="Foundation Logo"/>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default PartnersSection;
