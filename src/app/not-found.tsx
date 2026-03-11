/**
 * 404 Not Found page
 */
import type { Metadata } from 'next'
import Link from 'next/link'
import { Home } from 'lucide-react'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: '404 - 페이지를 찾을 수 없습니다',
}

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-center px-4 py-32 text-center sm:px-6 lg:px-8">
      <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
        404 오류
      </p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
        페이지를 찾을 수 없습니다
      </h1>
      <p className="mt-4 text-base text-gray-500 dark:text-gray-400">
        요청하신 페이지가 존재하지 않거나 이동되었습니다.
      </p>
      <div className="mt-8">
        <Link
          href="/"
          className={cn(
            'inline-flex items-center gap-2 rounded-lg px-5 py-2.5',
            'bg-indigo-600 text-sm font-medium text-white',
            'hover:bg-indigo-700',
            'dark:bg-indigo-500 dark:hover:bg-indigo-600',
            'transition-colors duration-200'
          )}
        >
          <Home className="h-4 w-4" />
          홈으로 돌아가기
        </Link>
      </div>
    </div>
  )
}
