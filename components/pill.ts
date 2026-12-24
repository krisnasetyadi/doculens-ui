import { cva } from 'class-variance-authority'

/**
 * The pill control of the public pages (DESIGN.md, Button). Put it on a real <button> or use PillLink.
 * On a dark picture (`.on-ink`) use `inverse` for the main action and `outline` for the other one.
 */
export const pillVariants = cva(
  "focus-ring inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full whitespace-nowrap transition-colors duration-150 ease-settle disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-[1.35em] [&_svg]:stroke-[1.75]",
  {
    variants: {
      tone: {
        primary: 'bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-pressed',
        inverse: 'bg-inverse text-inverse-foreground hover:bg-inverse/88 active:bg-inverse/80',
        dark: 'bg-inverse text-inverse-foreground hover:bg-primary hover:text-primary-foreground active:bg-primary-pressed',
        secondary: 'border border-border-strong bg-card text-foreground hover:bg-secondary',
        outline: 'border border-border-strong text-foreground hover:bg-foreground/10',
        ghost: 'text-muted-foreground hover:bg-secondary hover:text-secondary-foreground',
      },
      size: {
        md: 'type-label-md h-9 gap-2 px-4 pointer-coarse:h-11',
        lg: 'h-11 gap-3 px-4.75 font-manrope text-sm/[1.15] font-semibold tracking-[-0.027em]',
        xl: 'h-13 gap-3 px-6 font-manrope text-[15px]/[1.15] font-semibold tracking-[-0.027em]',
      },
    },
    defaultVariants: { tone: 'primary', size: 'md' },
  },
)
