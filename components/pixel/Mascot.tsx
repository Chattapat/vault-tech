import Image from 'next/image'
import { cn } from '@/lib/utils/cn'

type MascotName = 'bull' | 'bear' | 'lost-bull' | 'owl' | 'chip'

const ALT: Record<MascotName, string> = {
  bull: 'Bull mascot — green',
  bear: 'Bear mascot — red',
  'lost-bull': 'Lost bull mascot — for error states',
  owl: 'Owl mascot — for analysis posts',
  chip: 'Chip mascot — for semis posts',
}

export function Mascot({
  name,
  size = 96,
  className,
  alt,
}: {
  name: MascotName
  size?: number
  className?: string
  alt?: string
}) {
  return (
    <Image
      src={`/pixel/mascot-${name}.svg`}
      alt={alt ?? ALT[name]}
      width={size}
      height={size}
      className={cn('pixel inline-block', className)}
    />
  )
}
