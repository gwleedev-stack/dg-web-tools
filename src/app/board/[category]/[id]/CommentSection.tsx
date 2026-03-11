/**
 * 댓글 섹션 클라이언트 컴포넌트
 * SPEC: SPEC-TOOLS-001 Phase 4 - Community Board
 */
'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createComment, deleteComment } from '@/lib/actions/board'
import { formatRelativeTime } from '@/lib/date-utils'

interface Comment {
  id: string
  postId: string
  userId: string
  content: string
  createdAt: Date
  authorName: string | null
  authorImage: string | null
}

interface CommentSectionProps {
  postId: string
  initialComments: Comment[]
  currentUserId?: string
  isLoggedIn: boolean
}

export default function CommentSection({
  postId,
  initialComments,
  currentUserId,
  isLoggedIn,
}: CommentSectionProps) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()
  const [commentContent, setCommentContent] = useState('')
  const [error, setError] = useState<string | null>(null)

  const handleSubmitComment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!commentContent.trim()) return
    setError(null)

    startTransition(async () => {
      try {
        await createComment(postId, commentContent)
        setCommentContent('')
        router.refresh()
      } catch (err) {
        setError(err instanceof Error ? err.message : '댓글 작성에 실패했습니다')
      }
    })
  }

  const handleDeleteComment = (commentId: string) => {
    startTransition(async () => {
      try {
        await deleteComment(commentId)
        router.refresh()
      } catch {
        // 삭제 실패 시 무시
      }
    })
  }

  return (
    <div className="mt-6">
      <h2 className="mb-4 text-base font-semibold text-gray-900 dark:text-gray-100">
        댓글 {initialComments.length}개
      </h2>

      {/* 댓글 목록 */}
      {initialComments.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 text-center dark:border-gray-700 dark:bg-gray-900">
          <p className="text-sm text-gray-500 dark:text-gray-400">첫 번째 댓글을 남겨보세요</p>
        </div>
      ) : (
        <div className="space-y-4">
          {initialComments.map((comment) => (
            <div
              key={comment.id}
              className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2 text-sm">
                  {comment.authorImage && (
                    <img
                      src={comment.authorImage}
                      alt={comment.authorName ?? ''}
                      className="h-6 w-6 rounded-full"
                    />
                  )}
                  <span className="font-medium text-gray-900 dark:text-gray-100">
                    {comment.authorName ?? '익명'}
                  </span>
                  <span className="text-gray-400 dark:text-gray-600">·</span>
                  <time className="text-xs text-gray-500 dark:text-gray-400">
                    {formatRelativeTime(comment.createdAt)}
                  </time>
                </div>
                {currentUserId === comment.userId && (
                  <button
                    onClick={() => handleDeleteComment(comment.id)}
                    disabled={isPending}
                    className="shrink-0 text-xs text-gray-400 hover:text-red-500 dark:text-gray-600 dark:hover:text-red-400 transition-colors disabled:opacity-50"
                  >
                    삭제
                  </button>
                )}
              </div>
              <p className="mt-2 whitespace-pre-wrap text-sm text-gray-700 dark:text-gray-300">
                {comment.content}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* 댓글 작성 폼 */}
      <div className="mt-4">
        {isLoggedIn ? (
          <form onSubmit={handleSubmitComment} className="space-y-3">
            <textarea
              value={commentContent}
              onChange={(e) => setCommentContent(e.target.value)}
              placeholder="댓글을 입력하세요 (1~1000자)"
              rows={3}
              maxLength={1000}
              className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:placeholder-gray-600 dark:focus:border-indigo-400 resize-none"
              disabled={isPending}
            />
            <div className="flex items-center justify-between">
              <p className="text-xs text-gray-400 dark:text-gray-600">
                {commentContent.length}/1000
              </p>
              <button
                type="submit"
                disabled={isPending || commentContent.trim().length === 0}
                className="rounded-lg bg-indigo-600 px-4 py-1.5 text-sm font-medium text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isPending ? '작성 중...' : '댓글 작성'}
              </button>
            </div>
            {error && (
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            )}
          </form>
        ) : (
          <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-center dark:border-gray-700 dark:bg-gray-900">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              댓글을 작성하려면{' '}
              <Link
                href="/api/auth/signin"
                className="font-medium text-indigo-600 hover:underline dark:text-indigo-400"
              >
                로그인
              </Link>
              이 필요합니다
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
