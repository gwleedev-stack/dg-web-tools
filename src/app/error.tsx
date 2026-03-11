'use client'

/**
 * Error boundary page
 * Handles runtime errors gracefully
 */
import { useEffect } from 'react'
import { AlertTriangle, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error)
  }, [error])

  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-center px-4 py-32 text-center sm:px-6 lg:px-8">
      <div className="rounded-full bg-red-50 p-3 dark:bg-red-950">
        <AlertTriangle className="h-6 w-6 text-red-600 dark:text-red-400" />
      </div>
      <h1 className="mt-4 text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
        오류가 발생했습니다
      </h1>
      <p className="mt-2 text-base text-gray-500 dark:text-gray-400">
        예상치 못한 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.
      </p>
      {error.digest && (
        <p className="mt-2 text-xs text-gray-400 dark:text-gray-500">
          오류 코드: {error.digest}
        </p>
      )}
      <div className="mt-6">
        <Button
          onClick={reset}
          className="inline-flex items-center gap-2"
        >
          <RefreshCw className="h-4 w-4" />
          다시 시도
        </Button>
      </div>
    </div>
  )
}
