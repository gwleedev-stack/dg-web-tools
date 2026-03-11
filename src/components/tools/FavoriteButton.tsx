/**
 * Favorite button component
 * Toggle favorite status for a tool
 *
 * SPEC: SPEC-TOOLS-001 Phase 3.4 Task 2
 *
 * @MX:NOTE - 로그인 사용자만 즐겨찾기 가능
 */
'use client'

import { useState, useEffect, useCallback } from 'react'
import { Star } from 'lucide-react'
import { useSession } from 'next-auth/react'
import { toast } from 'sonner'
import { toggleFavorite, isFavorite } from '@/lib/actions/favorites'
import { cn } from '@/lib/utils'

interface FavoriteButtonProps {
  toolSlug: string
  className?: string
}

export default function FavoriteButton({
  toolSlug,
  className,
}: FavoriteButtonProps) {
  const { data: session, status } = useSession()
  const [favorited, setFavorited] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  // 로그인된 경우 즐겨찾기 상태 로드
  useEffect(() => {
    if (status !== 'authenticated' || !session?.user?.id) {
      setFavorited(false)
      return
    }

    isFavorite(session.user.id, toolSlug)
      .then(setFavorited)
      .catch((error) => {
        console.error('Failed to check favorite status:', error)
      })
  }, [status, session?.user?.id, toolSlug])

  // 즐겨찾기 토글 핸들러
  const handleToggle = useCallback(async () => {
    if (status !== 'authenticated' || !session?.user?.id) {
      toast.error('로그인 후 이용 가능합니다')
      return
    }

    setIsLoading(true)
    try {
      await toggleFavorite(session.user.id, toolSlug)
      setFavorited((prev) => !prev)
      toast.success(favorited ? '즐겨찾기에서 제거되었습니다' : '즐겨찾기에 추가되었습니다')
    } catch (error) {
      console.error('Failed to toggle favorite:', error)
      toast.error('즐겨찾기 업데이트에 실패했습니다')
    } finally {
      setIsLoading(false)
    }
  }, [favorited, session?.user?.id, status, toolSlug])

  return (
    <button
      onClick={handleToggle}
      disabled={isLoading || status !== 'authenticated'}
      aria-label={favorited ? '즐겨찾기 제거' : '즐겨찾기 추가'}
      className={cn(
        'flex items-center gap-1.5 rounded-lg px-3 py-2',
        'text-sm font-medium transition-colors',
        favorited
          ? 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-300 dark:hover:bg-yellow-900/50'
          : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        className
      )}
    >
      <Star
        className={cn(
          'h-4 w-4',
          favorited ? 'fill-current' : 'fill-none'
        )}
      />
      <span className="hidden sm:inline">
        {favorited ? '즐겨찾기됨' : '즐겨찾기'}
      </span>
    </button>
  )
}
