import Image from "next/image";

interface AvatarProps {
  src: string;
  alt: string;
  size?: number;
  preload?: boolean;
  className?: string;
}

/**
 * Circular profile photo rendered with Next.js Image optimization.
 */
export function Avatar({
  src,
  alt,
  size = 96,
  preload = false,
  className = "",
}: AvatarProps) {
  return (
    <div
      style={{ width: size, height: size }}
      className={`relative shrink-0 overflow-hidden rounded-full bg-surface ${className}`.trim()}
      draggable={false}
    >
      <Image
        src={src}
        alt={alt}
        draggable={false}
        fill
        sizes={`${size}px`}
        preload={preload}
        className="object-cover"
      />
    </div>
  );
}
