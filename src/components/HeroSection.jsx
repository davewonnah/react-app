import React from 'react';
import CountdownTimer from './CountdownTimer';
import OrangeLogo from '../assets/images/logo/Orange.jpg';
import HeroImage from '../assets/images/hero/hero-image.jpg';
import DonateButtons from './DonateButtons';

const HeroSection = ({ timeLeft }) => (
  <div className="relative bg-gradient-to-br from-gray-50 via-green-50 to-red-50 overflow-hidden">
    {/* Decorative Background */}
    <div className="absolute top-0 right-0 w-96 h-96 opacity-10">
      <div className="absolute top-20 right-20 text-9xl text-green-300 font-bold transform rotate-12">🎄2</div>
      <div className="absolute top-40 right-40 text-7xl text-red-300 font-bold">🎄0</div>
      <div className="absolute top-60 right-32 text-6xl text-green-300 font-bold">🎄2</div>
      <div className="absolute top-80 right-48 text-8xl text-red-300 font-bold">🎄5</div>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex gap-10 items-center">
        {/* Left Side */}
        <div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#193d5b] mb-6 leading-tight">
            THIS DECEMBER<br/>
            GIVE WITH <span className="text-red-600 border-r-4 border-red-600 pr-3 ml-2">PURPOSE</span>
          </h1>

          <p className="text-gray-600 text-lg mb-8 p-6 rounded max-w-xl">
            This season, let's come together to support local causes that are creating real change 
            in our communities. Your gift, big or small, can make a lasting impact.
          </p>

          <DonateButtons />
          <div className="flex gap-6 mb-6">
            <p className="text-xs text-black font-bold bg-[#ded9d6] p-4 rounded shadow-lg">
              <span className="text-gray-600 font-semibold">PLEASE NOTE:</span> Upon hover, red <br /> buttons should have a darker shade <br /> of red instead of the green
            </p>
            <p className="text-xs text-black font-bold bg-[#ded9d6] p-4 rounded shadow-lg">
              <span className="text-gray-600 font-semibold">PLEASE NOTE:</span> Upon hover, <br /> invert the colors (background takes text colors)
            </p>
          </div>


          <div className="flex items-center gap-3">
            <CountdownTimer timeLeft={timeLeft} />
            <span className="whitespace-nowrap text-[#c0bcb9]">In Partnership with</span>
            <div className="flex items-center gap-2">
              <img src={OrangeLogo} alt="Foundation mark" className="w-7 h-7 rounded object-cover" />
              <span className="text-2xl font-bold text-gray-800">Foundation</span>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex bg-yellow-100 width-100 hieght-100 items-start gap-6">
          <div
            className="
              absolute top-0 right-12 
              w-[380px] h-[600px] 
              overflow-hidden 
              shadow-[0_10px_40px_rgba(0,0,0,0.25)] 
              border-x-4 border-b-4 border-[#65a2a2]
              bg-white/10 backdrop-blur-sm 
            "
            style={{
              borderBottomLeftRadius: '50%',
              borderBottomRightRadius: '50%',
            }}
          >
            <img
              src={HeroImage}
              alt="Hero"
              className="w-full h-full object-cover"
            />
          </div>
            <div className="relative w-80 bg-[#ded9d6] top-0 right-40 p-4 rounded shadow-lg">
              <p className="text-xs font-bold text-black-400">
                <span className="text-gray-600 font-semibold">PLEASE NOTE:</span> Upon hover, red buttons should have a darker shade of red instead of the green
              </p>
            </div>
        </div>

      </div>
    </div>
  </div>
);

export default HeroSection;
