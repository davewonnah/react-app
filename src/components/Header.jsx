import React from 'react';
import { Gift, ChevronDown, LogIn } from 'lucide-react';
import ChristmasHat from '../assets/images/logo/images.jpg';

const Header = () => {
  return (
    <>
      {/* Navigation */}
      <nav className="bg-white shadow-lg shadow-black/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                  <Gift className="w-4 h-4 text-green-500" />
                </div>
              </div>
              <span className="text-xl text-[#81848c] font-semibold">
                <span className="text-green-500 font-bold">Radar </span>fundraise
              </span>
            </div>

            <div className="flex items-center gap-6">
              <button className="flex items-center gap-1 text-gray-700 hover:text-gray-900 font-bold">
                <span>
                  <span className="relative inline-block">
                    <img
                      src={ChristmasHat}
                      alt="Hat"
                      className="absolute -top-2 -left-1 w-8 h-4"
                    />
                    Li
                  </span>
                  beria Giving</span>
                <ChevronDown />
              </button>
              <button className="flex items-center gap-1 text-gray-700 hover:text-gray-900 font-bold">
                <span>Donate</span>
                <ChevronDown />
              </button>
              <button className="flex items-center gap-1 text-gray-700 hover:text-gray-900 font-bold">
                <span>About</span>
                <ChevronDown />
              </button>
              <button className="bg-red-600 text-white px-6 py-2 rounded-full font-medium hover:bg-red-700 transition">
                Start Raising Money
              </button>
              <button className="border border-gray-300 text-gray-700 px-6 py-2 rounded-full font-medium hover:bg-gray-50 transition flex items-center gap-2">
                <span>Login</span>
                <LogIn />
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Header;
