import React from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import StatsSection from "./components/StatsSection";
import PartnersSection from "./components/PartnersSection";

function App() {
  return (
    <div className="font-sans bg-white text-gray-800">
      <Header />
      <HeroSection />
      <StatsSection />
      <PartnersSection />
    </div>
  );
}

export default App;
