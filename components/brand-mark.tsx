import { cva, type VariantProps } from 'class-variance-authority'

import { BRAND } from '@/lib/brand'
import { LOGO_PATH, LOGO_VIEW_BOX } from '@/lib/logo'
import { cn } from '@/lib/utils'

/** The logo on its own, in the colour of the text around it. Size it with a `size-*` class. */
function LogoGlyph({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox={LOGO_VIEW_BOX} fill="currentColor" className={cn('shrink-0', className)}>
      <path d={LOGO_PATH} />
    </svg>
  )
}

/** The logo next to the name, both sized from the font size of the element. */
function BrandLockup({ className, glyphClassName }: { className?: string; glyphClassName?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-[0.36em] font-manrope leading-none font-bold tracking-[-0.055em]', className)}>
      <LogoGlyph className={cn('size-[1.14em]', glyphClassName)} />
      {BRAND.name}
    </span>
  )
}

/** The logo tile. Place it inside a `group` (a link) and the ring grows on hover. */
const brandMarkVariants = cva(
  'grid shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground shadow-[0_0_0_4px_rgba(74,124,255,0.15)] transition-shadow group-hover:shadow-[0_0_0_6px_rgba(74,124,255,0.2)]',
  {
    variants: {
      size: {
        sm: 'size-7 [&>svg]:size-4',
        md: 'size-9 [&>svg]:size-5',
      },
    },
    defaultVariants: { size: 'md' },
  },
)

function BrandMark({ size, className }: VariantProps<typeof brandMarkVariants> & { className?: string }) {
  return (
    <span aria-hidden="true" className={cn(brandMarkVariants({ size }), className)}>
      <LogoGlyph />
    </span>
  )
}

export { BrandLockup, BrandMark, LogoGlyph }
