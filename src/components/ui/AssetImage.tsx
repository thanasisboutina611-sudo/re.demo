import Image from "next/image";

interface AssetImageProps {
  src: string;
  alt: string;
  className?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
}

export function AssetImage({
  src,
  alt,
  className = "",
  fill,
  width,
  height,
  priority,
}: AssetImageProps) {
  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        className={`object-contain drop-shadow-lg ${className}`}
        priority={priority}
        sizes="(max-width:768px) 50vw, 200px"
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width ?? 120}
      height={height ?? 120}
      className={`object-contain drop-shadow-lg ${className}`}
      priority={priority}
    />
  );
}
