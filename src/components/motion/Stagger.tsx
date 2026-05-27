import { Children, ReactNode } from 'react';
import Reveal from './Reveal';

interface StaggerProps {
  children: ReactNode;
  className?: string;
  childClassName?: string;
  delay?: number;
  step?: number;
}

export default function Stagger({
  children,
  className = '',
  childClassName = '',
  delay = 0,
  step = 90,
}: StaggerProps) {
  return (
    <div className={className}>
      {Children.toArray(children).map((child, index) => (
        <Reveal key={index} delay={delay + index * step} className={childClassName}>
          {child}
        </Reveal>
      ))}
    </div>
  );
}
