import { Feather } from 'lucide-react';

export default function BrandMark({ size = 'md' }) {
  const boxClass =
    size === 'sm' ? 'h-7 w-7 rounded-md' : 'h-8 w-8 rounded-md';
  const iconClass = size === 'sm' ? 'h-3.5 w-3.5' : 'h-4 w-4';

  return (
    <span
      className={`inline-flex items-center justify-center bg-forest text-bone ${boxClass}`}
      aria-hidden="true"
    >
      <Feather className={iconClass} />
    </span>
  );
}
