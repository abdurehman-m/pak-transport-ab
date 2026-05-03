import React from 'react';

interface SectionHeadingProps {
  label: string;
  title: string;
  description: string;
  light?: boolean;
}

export default function SectionHeading({ label, title, description, light = false }: SectionHeadingProps) {
  return (
    <div className="text-center mb-12">
      <p className={`text-sm uppercase tracking-widest mb-2 ${light ? 'text-white/70' : 'text-primary'}`}>
        {label}
      </p>
      <h2 className={`text-3xl lg:text-4xl font-bold ${light ? 'text-white' : 'text-secondary'}`}>
        {title}
      </h2>
      <p className={`mt-4 max-w-2xl mx-auto ${light ? 'text-white/70' : 'text-gray-600'}`}>
        {description}
      </p>
    </div>
  );
}