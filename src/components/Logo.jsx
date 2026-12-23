import React from 'react';

const logoSrc = `${import.meta.env.BASE_URL}logo.png`;

export default function Logo({ className = '' }) {
  return (
    <div
      className={`overflow-hidden rounded-3xl border border-stone-200 bg-stone-950 shadow-2xl ${className}`}
    >
      <img
        src={logoSrc}
        alt="Underrated AI Atlas — An Exploration of the Hidden Landscapes of Artificial Intelligence"
        className="w-full h-auto block object-cover"
      />
    </div>
  );
}
