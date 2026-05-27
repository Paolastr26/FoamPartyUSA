import Reveal from '../motion/Reveal';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  accent?: string;
  titleEnd?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  accent,
  titleEnd,
  align = 'center',
  theme = 'light',
  className = '',
}: SectionHeaderProps) {
  const isDark = theme === 'dark';

  return (
    <Reveal className={`${align === 'center' ? 'text-center' : 'text-left'} ${className}`}>
      {eyebrow && (
        <p className="mb-4 text-xs font-semibold uppercase tracking-[3px] text-[#5BC8EE]">
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-4xl font-black sm:text-5xl ${
          isDark ? 'text-white' : 'text-[#2C2C2A]'
        }`}
      >
        {title}
        {accent && <span className="text-[#5BC8EE]">{accent}</span>}
        {titleEnd}
      </h2>
    </Reveal>
  );
}
