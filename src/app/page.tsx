"use client";
import React, { useState, useEffect, useRef } from "react";

export default function CallPageAlt() {
  const [number, setNumber] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-focus on load
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Allow only digits
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, ""); // remove non-digits
    setNumber(value);
  };

  // Check if number is exactly 10 digits
  const isValid = /^\d{10}$/.test(number);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <div className="backdrop-blur-lg bg-white/10 border border-gray-700 rounded-2xl shadow-2xl p-8 w-96 text-center">
        <h1 className="text-3xl font-bold text-white mb-6">📱 Dial a Number</h1>

        {/* Input Field */}
        <input
          ref={inputRef}
          type="tel"
          maxLength={10}
          placeholder="Enter 10-digit number"
          value={number}
          onChange={handleChange}
          className="bg-black/50 text-white border border-gray-600 rounded-lg px-4 py-2 mb-3 w-full text-center placeholder-gray-400 focus:ring-2 focus:ring-blue-400 outline-none"
        />

        {/* Error message */}
        {number && !isValid && (
          <p className="text-red-400 text-sm mb-2">
            Number must be exactly 10 digits
          </p>
        )}

        {/* Call Button */}
        {isValid ? (
          <a
            href={`tel:${number}`}
            className="bg-blue-600 hover:bg-blue-700 transition text-white font-semibold px-6 py-2 rounded-lg w-full inline-block"
          >
            Call {number}
          </a>
        ) : (
          <button
            disabled
            className="bg-gray-600 text-white font-semibold px-6 py-2 rounded-lg w-full cursor-not-allowed"
          >
            Enter Valid Number
          </button>
        )}
      </div>
    </div>
  );
}
