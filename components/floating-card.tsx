import { ReactNode } from 'react';

interface FloatingCardProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function FloatingCard({ children, className = '' }: FloatingCardProps) {
  return <div className={`rounded-lg border border-slate-200 bg-white p-8 ${className}`}>{children}</div>;
}
