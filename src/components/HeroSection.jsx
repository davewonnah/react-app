import React from "react";
import { motion } from "framer-motion";
import CountdownTimer from "./CountdownTimer";
import DonateButtons from "./DonateButtons";
import Heroimage from "../assets/images/hero/hero-image.jpg";

export default function HeroSection() {
  const typingWords = ["purpose", "love", "care"];
  const [wordIndex, setWordIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % typingWords.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="flex flex-col md:flex-row items-center justify-between gap-8 px-6 md:px-10 py-12 md:py-16 bg-[#FDF9F6]">
      <div className="max-w-xl space-y-6">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          THIS DECEMBER, GIVE WITH{" "}
          <motion.span
            key={wordIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-red-600 border-e-4 border-red-600 pr-2"
          >
            {typingWords[wordIndex].toUpperCase()}
          </motion.span>
        </h1>

        <p className="text-gray-600">
          This season, let’s come together to support local causes that create real change
          in our communities. Your gift, big or small, can make a lasting impact.
        </p>

        <DonateButtons />
        <CountdownTimer />
      </div>

      <div className="w-full md:w-auto md:ml-10 md:-mt-16 flex justify-center md:justify-end hero-image">
        <div className="overflow-hidden rounded-b-[2.9rem] shadow-lg w-full max-w-md mx-auto min-h-[220px] sm:min-h-[320px] md:min-h-[520px]">
          <img
            src={Heroimage}
            alt="People giving gifts"
            className="w-full h-full object-cover block"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
