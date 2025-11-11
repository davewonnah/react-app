import React from 'react';

const StatsSection = () => (
  <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-teal-700">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-3 gap-8">
        {[
          { title: 'Amount Raised', value: '2.21K' },
          { title: 'Available Causes', value: '2.21K' },
          { title: 'Donors', value: '2.21K' },
        ].map((stat, i) => (
          <div
            key={i}
            className={`text-center ${i < 2 ? 'border-r border-blue-600' : ''}`}
          >
            <div className="text-sm text-blue-200 uppercase tracking-wider mb-2">
              {stat.title}
            </div>
            <div className="text-5xl font-bold text-white">{stat.value}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default StatsSection;
