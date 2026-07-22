import React from 'react';
import { Badge } from './Badge';

export function SectionHeading({
  badge,
  badgeIcon,
  title,
  highlight,
  subtitle,
  align = 'center',
  className = '',
}) {
  const alignment = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col mb-10 md:mb-14 ${alignment} ${className}`}>
      {badge && (
        <div className="mb-3">
          <Badge variant="blue" icon={badgeIcon}>
            {badge}
          </Badge>
        </div>
      )}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-brand-dark tracking-tight leading-snug max-w-3xl">
        {title}{' '}
        {highlight && (
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent">
            {highlight}
          </span>
        )}
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm sm:text-base text-brand-gray max-w-2xl font-normal leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
