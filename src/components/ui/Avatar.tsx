import Image from "next/image";

interface AvatarProps {
  src: string;
  darkSrc?: string;
  alt: string;
  size?: number;
  preload?: boolean;
  className?: string;
}

/**
 * Circular profile photo supporting instant, flicker-free light/dark variants.
 */
export function Avatar({
  src,
  darkSrc,
  alt,
  size = 96,
  preload = false,
  className = "",
}: AvatarProps) {
  return (
    <div
      style={{ width: size, height: size }}
      className={`relative shrink-0 overflow-hidden rounded-full bg-surface dark:ring-1 dark:ring-white/10 ${className}`.trim()}
      draggable={false}
    >
      <Image
        src={src}
        alt={alt}
        draggable={false}
        fill
        sizes={`${size}px`}
        preload={preload}
        className={`object-cover ${darkSrc ? "dark:hidden" : ""}`.trim()}
      />

      {darkSrc && (
        <Image
          src={darkSrc}
          alt={alt}
          draggable={false}
          fill
          sizes={`${size}px`}
          preload={preload}
          className="hidden scale-110 object-cover dark:block"
        />
      )}
    </div>
  );
}
