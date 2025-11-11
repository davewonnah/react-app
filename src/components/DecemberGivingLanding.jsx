import React, { useState, useEffect } from 'react';
import Header from './Header';
import HeroSection from './HeroSection';
import StatsSection from './StatsSection';
import PartnersSection from './PartnersSection';

const DecemberGivingLanding = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 15,
    hours: 20,
    minutes: 40,
    seconds: 9
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;
        if (seconds > 0) seconds--;
        else {
          seconds = 59;
          if (minutes > 0) minutes--;
          else {
            minutes = 59;
            if (hours > 0) hours--;
            else {
              hours = 23;
              if (days > 0) days--;
            }
          }
        }
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <HeroSection timeLeft={timeLeft} />
      <StatsSection />
      <PartnersSection />
    </div>
  );
};

export default DecemberGivingLanding;
