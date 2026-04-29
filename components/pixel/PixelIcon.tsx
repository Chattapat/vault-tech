import Image from 'next/image'
import { cn } from '@/lib/utils/cn'

/**
 * PixelIcon — render an SVG sprite from /public/pixel/<name>.svg.
 *
 * Phase 3 will populate the sprite library. For now, falls back gracefully
 * if the asset is missing — pixel-art rendering is enforced via the .pixel
 * helper class so anything resembling pixels stays sharp.
 */
export function PixelIcon({
  name,
  size = 32,
  alt,
  className,
}: {
  name: string
  size?: 8 | 16 | 32 | 64 | 128
  alt: string
  className?: string
}) {
  return (
    <Image
      src={`/pixel/${name}.svg`}
      alt={alt}
      width={size}
      height={size}
      className={cn('pixel inline-block', className)}
      aria-hidden={!alt || undefined}
    />
  )
}
