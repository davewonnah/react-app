 import React, { useEffect, useState } from "react";

export default function CountdownTimer() {
  const targetDate = new Date("2025-12-25T00:00:00").getTime();
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const diff = targetDate - now;
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <div className="flex space-x-4 mt-6">
      {Object.entries(timeLeft).map(([label, value]) => (
        <div
          key={label}
          className="bg-blue-900 text-white px-4 py-3 rounded-md text-center w-20"
        >
          <p className="text-2xl font-bold">{value}</p>
          <p className="uppercase text-xs">{label}</p>
        </div>
      ))}
    </div>
  );
}
