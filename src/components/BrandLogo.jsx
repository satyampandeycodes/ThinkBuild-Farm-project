import React from 'react';
import { Leaf } from 'lucide-react';

export default function BrandLogo({ variant = 'dark', className = '' }) {
  const isLight = variant === 'light';

  return (
    <span className={`inline-flex items-center gap-2 lg:gap-2.5 select-none ${className}`}>
      <span
        className={`flex h-8 w-8 lg:h-9 lg:w-9 items-center justify-center rounded-lg lg:rounded-xl transition-colors ${
          isLight
            ? 'bg-white/15 border border-white/25 text-white backdrop-blur-sm'
            : 'bg-[#1B5E20] text-white shadow-sm'
        }`}
      >
        <Leaf className="h-4 w-4 lg:h-5 lg:w-5 stroke-[2]" aria-hidden="true" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`text-[15px] lg:text-[17px] font-bold tracking-tight ${
            isLight ? 'text-white' : 'text-[#142419]'
          }`}
        >
          DSE <span className={isLight ? 'text-[#E8F5E9] font-semibold' : 'text-[#1B5E20]'}>FRESH</span>
        </span>
        <span
          className={`text-[9px] lg:text-[10px] font-medium tracking-[0.12em] uppercase mt-0.5 ${
            isLight ? 'text-white/75' : 'text-[#526358]'
          }`}
        >
          India Exports
        </span>
      </span>
    </span>
  );
}

