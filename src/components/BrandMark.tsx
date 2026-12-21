import Image from 'next/image';

interface BrandMarkProps {
  variant?: 'light' | 'dark';
  size?: number;
}

export default function BrandMark({ variant = 'light', size = 34 }: BrandMarkProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full ${
        variant === 'dark' ? 'ring-1 ring-white/25' : 'ring-1 ring-navy-900/15'
      }`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <Image
        src="/web-app-manifest-192x192.png"
        alt=""
        width={size}
        height={size}
        className="h-full w-full object-cover"
      />
    </span>
  );
}
