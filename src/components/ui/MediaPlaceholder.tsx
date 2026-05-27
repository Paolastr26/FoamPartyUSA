import { ImageIcon, Video } from 'lucide-react';

interface MediaPlaceholderProps {
  label?: string;
  type?: 'image' | 'video';
  className?: string;
}

export default function MediaPlaceholder({
  label,
  type = 'image',
  className = '',
}: MediaPlaceholderProps) {
  const Icon = type === 'video' ? Video : ImageIcon;

  return (
    <div
      className={`flex h-full min-h-[220px] w-full items-center justify-center bg-[linear-gradient(135deg,#E1F7F2,#F0EEFF,#FFF0E8)] ${className}`}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center gap-3 text-[#2C2C2A]/45">
        <Icon size={32} strokeWidth={1.5} />
        {label && <span className="text-xs font-bold uppercase tracking-[2px]">{label}</span>}
      </div>
    </div>
  );
}
