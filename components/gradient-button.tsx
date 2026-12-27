import { ReactNode } from 'react';
import Link from 'next/link';

interface GradientButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'whatsapp';
  className?: string;
  external?: boolean;
}

const variants = {
  primary: 'bg-gold text-ink hover:bg-gold-light',
  secondary: 'border border-slate-400 bg-ink text-white hover:border-gold hover:text-gold-light',
  whatsapp: 'bg-[#0f7a43] text-white hover:bg-[#0b6135]',
};

export function GradientButton({ children, href, onClick, variant = 'primary', className = '', external = false }: GradientButtonProps) {
  const classes = `inline-flex items-center justify-center rounded-md px-6 py-3.5 font-semibold transition-colors ${variants[variant]} ${className}`;

  if (href && external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }
  if (href) return <Link href={href} className={classes}>{children}</Link>;
  return <button onClick={onClick} className={classes}>{children}</button>;
}
