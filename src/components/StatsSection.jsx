import React from "react";

// ...existing code...
export default function StatsSection() {
  const stats = [
    { label: "AMOUNT RAISED", value: "2.21K" },
    { label: "AVAILABLE CAUSES", value: "2.21K" },
    { label: "DONORS", value: "2.21K" },
  ];

  return (
    <section className="bg-gradient-to-r from-blue-800 to-blue-700 text-white py-10 flex justify-around">
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          // only add the border classes for the first two items
          className={`${i > 0 ? "border-s-4 border-white" : ""} text-center px-6`}
        >
          <p className="text-sm mt-1">{stat.label}</p>
          <p className="text-3xl font-bold">{stat.value}</p>
        </div>
      ))}
    </section>
  );
}