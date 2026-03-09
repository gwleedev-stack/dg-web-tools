/**
 * ToolCard component
 * Displays a tool with name, description, and category badge
 */
import Link from 'next/link'
import type { Tool } from '@/types/tools'
import { cn } from '@/lib/utils'

interface ToolCardProps {
  tool: Tool
  className?: string
}

export default function ToolCard({ tool, className }: ToolCardProps) {
  const href = `/tools/${tool.category}/${tool.slug}`

  return (
    <Link
      href={href}
      className={cn(
        'group block rounded-xl border border-gray-200 bg-white p-6',
        'hover:border-indigo-300 hover:shadow-md',
        'transition-all duration-200 ease-in-out',
        'dark:border-gray-800 dark:bg-gray-900',
        'dark:hover:border-indigo-700',
        className
      )}
    >
      <div className="flex flex-col gap-3">
        {/* Category badge */}
        <span
          className={cn(
            'inline-flex w-fit items-center rounded-full px-2.5 py-0.5',
            'text-xs font-medium',
            'bg-indigo-50 text-indigo-700',
            'dark:bg-indigo-950 dark:text-indigo-300'
          )}
        >
          {tool.category}
        </span>

        {/* Tool name */}
        <h3
          className={cn(
            'text-base font-semibold text-gray-900',
            'group-hover:text-indigo-600',
            'dark:text-gray-100 dark:group-hover:text-indigo-400',
            'transition-colors duration-200'
          )}
        >
          {tool.name}
        </h3>

        {/* Tool description */}
        <p className="text-sm text-gray-500 dark:text-gray-400">
          {tool.description}
        </p>
      </div>
    </Link>
  )
}
