import Image from 'next/image'

import { cn } from '@/lib/utils'

/**
 * A picture that fills its (relative, clipped) parent, with a tint over it that keeps the text on top
 * readable. Decorative, so it has no alt text. `priority` is for the one above the fold.
 */
export function ArtBackground({
  src,
  className,
  tintClassName,
  priority = false,
}: {
  src: string
  /** The part of the picture to keep in view: an `object-[x_y]` class. */
  className?: string
  /** The gradient over the picture, as background classes. */
  tintClassName?: string
  priority?: boolean
}) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <Image src={src} alt="" fill sizes="100vw" priority={priority} className={cn('object-cover', className)} />
      <div className={cn('absolute inset-0', tintClassName)} />
    </div>
  )
}
