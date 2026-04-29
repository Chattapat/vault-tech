import Image from 'next/image'
import type { Category } from '@/lib/types'
import { cn } from '@/lib/utils/cn'

export function CategoryIcon({
  category,
  size = 16,
  className,
}: {
  category: Category
  size?: number
  className?: string
}) {
  if (!category.pixelIcon) return null
  return (
    <Image
      src={category.pixelIcon.image.src}
      alt={category.pixelIcon.alt}
      width={size}
      height={size}
      className={cn('pixel inline-block', className)}
    />
  )
}
