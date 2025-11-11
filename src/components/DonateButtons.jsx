import React from 'react';

const DonateButtons = () => (
  <div className="flex gap-4 mb-6">
    <button className="bg-red-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-red-700 transition shadow-lg">
      Donate to Causes
    </button>
    <button className="bg-white border-2 border-gray-300 text-gray-800 px-8 py-4 rounded-full font-semibold hover:bg-gray-50 transition">
      Donate to Organizations
    </button>
  </div>
);

export default DonateButtons;
