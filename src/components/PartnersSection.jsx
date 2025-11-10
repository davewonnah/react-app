import React from "react";
import foundationImage from "../assets/images/partners/smiling-kids.jpg";

export default function PartnersSection() {
  return (
    <section className="text-center py-16 px-10">
      <h2 className="text-2xl font-semibold mb-8">
        Inspiring generosity with <span className="font-bold text-orange-600">Foundation</span>
      </h2>
      <div className="max-w-4xl mx-auto rounded-lg overflow-hidden shadow-lg">
        <img
          src={foundationImage}
          alt="Children smiling"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
}
