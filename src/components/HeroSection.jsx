import React from 'react';
import CountdownTimer from './CountdownTimer';
import OrangeLogo from '../assets/images/logo/Orange.jpg';
import DonateButtons from './DonateButtons';

const HeroSection = ({ timeLeft }) => (
  <div className="relative bg-gradient-to-br from-gray-50 via-green-50 to-red-50 overflow-hidden">
    {/* Decorative Background */}
    <div className="absolute top-0 right-0 w-96 h-96 opacity-10">
      <div className="absolute top-20 right-20 text-9xl text-green-300 font-bold transform rotate-12">2</div>
      <div className="absolute top-40 right-40 text-7xl text-red-300 font-bold">0</div>
      <div className="absolute top-60 right-32 text-6xl text-green-300 font-bold">2</div>
      <div className="absolute top-80 right-48 text-8xl text-red-300 font-bold">5</div>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* Left Side */}
        <div>
          <h1 className="text-6xl font-bold text-gray-800 leading-tight mb-4">
            THIS DECEMBER,<br />
            GIVE WITH <span className="text-red-600">PURPOSE</span>
          </h1>

          <p className="text-gray-600 text-lg mb-8">
            This season, let's come together to support local causes that are creating real change 
            in our communities. Your gift, big or small, can make a lasting impact.
          </p>

          <DonateButtons />

          <div className="space-y-2 mb-8">
            <p className="text-xs text-gray-500">
              <span className="font-semibold">PLEASE NOTE:</span> Upon hover, red buttons should have a darker shade of red instead of the green
            </p>
            <p className="text-xs text-gray-500">
              <span className="font-semibold">PLEASE NOTE:</span> Upon hover, invert the colors (background takes text colors)
            </p>
            <p className="text-xs text-gray-500">
              color code: <span className="font-mono">#B00021</span>
            </p>
          </div>


          <div className="flex items-center gap-3">
            <CountdownTimer timeLeft={timeLeft} />
            <span className="whitespace-nowrap">In Partnership with</span>
            <div className="flex items-center gap-2">
              <img src={OrangeLogo} alt="Foundation mark" className="w-7 h-7 rounded object-cover" />
              <span className="text-2xl font-bold text-gray-800">Foundation</span>
            </div>
          </div>
        </div>

        {/* Right Side */}
        {/* <div className="absolute">
          <div className="absolute bottom-0 w-full bg-blue-500 text-white p-4 text-center">
            <div className="aspect-square bg-gradient-to-br from-red-600 to-red-700 flex items-center justify-center">
              <div className="text-center text-white p-12">
                <div className="text-3xl font-bold mb-4">[Hero Image]</div>
              </div>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  </div>
);

export default HeroSection;
