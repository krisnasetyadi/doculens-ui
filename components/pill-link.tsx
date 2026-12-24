'use client'

import type { ComponentProps } from 'react'
import Link, { useLinkStatus } from 'next/link'
import type { VariantProps } from 'class-variance-authority'

import { pillVariants } from '@/components/pill'
import { Spinner } from '@/components/ui/spinner'
import { cn } from '@/lib/utils'

/** Shows that the next page is on its way. Rendered inside the link, where Next reports its status. */
function PendingSpinner() {
  const { pending } = useLinkStatus()
  return pending ? <Spinner aria-hidden="true" role="presentation" aria-label={undefined} /> : null
}

/**
 * A pill that goes somewhere. A real link: it can be opened in a new tab and followed by a crawler.
 *
 * Nothing is fetched before the click. For a guest `/home` answers with a redirect to `/login`, and a
 * prefetched redirect would still be used after signing in, sending the user back to the login page.
 */
export function PillLink({
  tone,
  size,
  className,
  children,
  ...props
}: ComponentProps<typeof Link> & VariantProps<typeof pillVariants>) {
  return (
    <Link prefetch={false} className={cn(pillVariants({ tone, size }), className)} {...props}>
      {children}
      <PendingSpinner />
    </Link>
  )
}
