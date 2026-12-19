import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

export interface StaggerGridProps {
  children: ReactNode;
  className?: string;
}

export function StaggerGrid({ children, className }: StaggerGridProps) {
  return <Reveal className={className} direction="none">{children}</Reveal>;
}

export function StaggerItem({ children, className }: StaggerGridProps) {
  return <div className={className}>{children}</div>;
}
