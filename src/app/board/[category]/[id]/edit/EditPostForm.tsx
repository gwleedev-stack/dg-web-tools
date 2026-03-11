/**
 * 게시글 수정 폼 클라이언트 컴포넌트
 * SPEC: SPEC-TOOLS-001 Phase 4 - Community Board
 */
'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { updatePost } from '@/lib/actions/board'

interface EditPostFormProps {
  postId: string
  category: string
  initialTitle: string
  initialContent: string
}

export default function EditPostForm({
  postId,
  category,
  initialTitle,
  initialContent,
}: EditPostFormProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [title, setTitle] = useState(initialTitle)
  const [content, setContent] = useState(initialContent)
  const [error, setError] = useState<string | null>(null)

  const hasChanges = title !== initialTitle || content !== initialContent

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!hasChanges) return
    setError(null)

    startTransition(async () => {
      try {
        await updatePost(postId, { title, content })
        router.push(`/board/${category}/${postId}`)
        router.refresh()
      } catch (err) {
        setError(err instanceof Error ? err.message : '게시글 수정에 실패했습니다')
      }
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* 제목 */}
      <div>
        <label
          htmlFor="title"
          className="block text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          제목 <span className="text-red-500">*</span>
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:focus:border-indigo-400"
          maxLength={100}
          disabled={isPending}
          required
        />
        <p className="mt-1 text-xs text-gray-400 dark:text-gray-600">
          {title.length}/100
        </p>
      </div>

      {/* 내용 */}
      <div>
        <label
          htmlFor="content"
          className="block text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          내용 <span className="text-red-500">*</span>
        </label>
        <textarea
          id="content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={12}
          className="mt-1 block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:focus:border-indigo-400 resize-y"
          maxLength={10000}
          disabled={isPending}
          required
        />
        <p className="mt-1 text-xs text-gray-400 dark:text-gray-600">
          {content.length}/10000
        </p>
      </div>

      {/* 오류 메시지 */}
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-400">
          {error}
        </div>
      )}

      {/* 버튼 */}
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => router.back()}
          className="flex-1 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors"
          disabled={isPending}
        >
          취소
        </button>
        <button
          type="submit"
          className="flex-1 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={isPending || !hasChanges || title.length < 2 || content.length < 10}
        >
          {isPending ? '저장 중...' : '수정 저장'}
        </button>
      </div>
    </form>
  )
}
