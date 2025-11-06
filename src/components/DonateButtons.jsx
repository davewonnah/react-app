 import React from "react";

export default function DonateButtons() {
  return (
    <div className="flex space-x-4">
      <button className="bg-red-600 text-white px-5 py-3 rounded-lg hover:bg-red-700 transition">
        Donate to Causes
      </button>
      <button className="border border-gray-400 px-5 py-3 rounded-lg hover:bg-gray-100 transition">
        Donate to Organizations
      </button>
    </div>
  );
}
