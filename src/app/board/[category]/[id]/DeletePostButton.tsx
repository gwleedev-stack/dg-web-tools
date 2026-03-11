/**
 * 게시글 삭제 버튼 클라이언트 컴포넌트
 * SPEC: SPEC-TOOLS-001 Phase 4 - Community Board
 */
'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { deletePost } from '@/lib/actions/board'

interface DeletePostButtonProps {
  postId: string
  category: string
}

export default function DeletePostButton({ postId, category }: DeletePostButtonProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [isConfirming, setIsConfirming] = useState(false)

  const handleDelete = () => {
    if (!isConfirming) {
      setIsConfirming(true)
      // 3초 후 자동으로 취소
      setTimeout(() => setIsConfirming(false), 3000)
      return
    }

    startTransition(async () => {
      try {
        await deletePost(postId)
        router.push(`/board/${category}`)
        router.refresh()
      } catch {
        setIsConfirming(false)
      }
    })
  }

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className={`text-sm font-medium transition-colors ${
        isConfirming
          ? 'text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300'
          : 'text-gray-500 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-400'
      } disabled:opacity-50`}
    >
      {isPending ? '삭제 중...' : isConfirming ? '정말 삭제?' : '삭제'}
    </button>
  )
}
