import React from 'react';

const CountdownTimer = ({ timeLeft }) => (
  <div className="flex gap-2 mb-8">
    {['days', 'hours', 'minutes', 'seconds'].map((unit, i) => (
      <React.Fragment key={unit}>
        <div className="bg-[#295772] text-white p-4 rounded text-center min-w-[80px]">
          <div className="text-3xl font-bold">{String(timeLeft[unit]).padStart(2, '0')}</div>
          <div className="text-xs mt-1">{unit.toUpperCase()}</div>
        </div>
        {i < 3 && <div className="flex items-center text-2xl font-bold text-[#295772]">:</div>}
      </React.Fragment>
    ))}
  </div>
);

export default CountdownTimer;
