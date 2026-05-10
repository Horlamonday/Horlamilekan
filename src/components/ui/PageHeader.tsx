import React from 'react';
import { cn } from '@/lib/utils';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
  dark?: boolean;
}

export function PageHeader({ title, subtitle, className, dark = true }: PageHeaderProps) {
  return (
    <section className={cn(
      "relative pt-40 pb-20 md:pt-48 md:pb-32 overflow-hidden",
      dark ? "bg-solar-blue text-white" : "bg-gray-50 text-solar-blue",
      className
    )}>
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">{title}</h1>
          {subtitle && (
            <p className={cn(
               "text-xl md:text-2xl font-light max-w-2xl",
               dark ? "text-gray-300" : "text-gray-600"
            )}>
              {subtitle}
            </p>
          )}
        </div>
      </div>
      
      {/* Abstract Background Element */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-solar-yellow rounded-full blur-[100px]"></div>
      </div>
    </section>
  );
}
