/**
 * Footer component
 * Site footer with links and copyright info
 */
import Link from 'next/link'
import { cn } from '@/lib/utils'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      className={cn(
        'border-t border-gray-200 dark:border-gray-800',
        'bg-gray-50 dark:bg-gray-950'
      )}
    >
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          {/* Logo and tagline */}
          <div className="flex flex-col items-center gap-1 sm:items-start">
            <Link
              href="/"
              className="text-sm font-bold text-gray-900 dark:text-gray-100"
            >
              DG Web Tools
            </Link>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              개발자를 위한 무료 온라인 도구 모음
            </p>
          </div>

          {/* Links */}
          <nav className="flex items-center gap-4">
            <Link
              href="/tools"
              className={cn(
                'text-xs text-gray-500 hover:text-gray-900',
                'dark:text-gray-400 dark:hover:text-gray-100',
                'transition-colors duration-200'
              )}
            >
              도구
            </Link>
            <Link
              href="/board"
              className={cn(
                'text-xs text-gray-500 hover:text-gray-900',
                'dark:text-gray-400 dark:hover:text-gray-100',
                'transition-colors duration-200'
              )}
            >
              게시판
            </Link>
          </nav>
        </div>

        {/* Copyright */}
        <div className="mt-6 border-t border-gray-200 pt-6 dark:border-gray-800">
          <p className="text-center text-xs text-gray-400 dark:text-gray-500">
            &copy; {currentYear} DG Web Tools. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
