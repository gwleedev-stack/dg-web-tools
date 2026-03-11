/**
 * ToolLayout component
 * Shared layout wrapper for individual tool pages
 */
import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import FavoriteButton from './FavoriteButton'
import ShareButton from './ShareButton'

interface ToolLayoutProps {
  title: string
  description: string
  toolSlug?: string
  children: ReactNode
  className?: string
}

export default function ToolLayout({
  title,
  description,
  toolSlug,
  children,
  className,
}: ToolLayoutProps) {
  return (
    <div
      className={cn(
        'mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8',
        className
      )}
    >
      {/* Tool header */}
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <h1
            className={cn(
              'text-2xl font-bold tracking-tight',
              'text-gray-900 dark:text-gray-100'
            )}
          >
            {title}
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            {description}
          </p>
        </div>
        {/* Action buttons */}
        <div className="flex shrink-0 items-center gap-2">
          <ShareButton />
          {/* Favorite button (if toolSlug provided) */}
          {toolSlug && <FavoriteButton toolSlug={toolSlug} />}
        </div>
      </div>

      {/* Tool content */}
      <div>{children}</div>
    </div>
  )
}
