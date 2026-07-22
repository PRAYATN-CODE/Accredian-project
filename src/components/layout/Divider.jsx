import React from 'react';

export function Divider({ className = '' }) {
  return (
    <div className={`w-full h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent ${className}`} />
  );
}
