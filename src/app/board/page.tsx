/**
 * 게시판 메인 페이지
 * SPEC: SPEC-TOOLS-001 Phase 4 - Community Board
 *
 * @MX:NOTE - 모든 카테고리 게시글을 표시하는 메인 게시판 페이지
 */
import type { Metadata } from 'next'
import Link from 'next/link'
import { getPosts } from '@/lib/actions/board'
import { auth } from '@/lib/auth'
import { formatRelativeTime } from '@/lib/date-utils'

export const metadata: Metadata = {
  title: '커뮤니티 게시판',
  description: '도구 제안, Q&A, 자유로운 토론을 위한 커뮤니티 게시판',
}

const CATEGORY_LABELS: Record<string, string> = {
  suggestion: '도구 제안',
  qa: 'Q&A',
  free: '자유게시판',
}

const CATEGORY_COLORS: Record<string, string> = {
  suggestion: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  qa: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  free: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400',
}

interface BoardPageProps {
  searchParams: Promise<{ page?: string }>
}

export default async function BoardPage({ searchParams }: BoardPageProps) {
  const params = await searchParams
  const page = Number(params.page) || 1
  const session = await auth()

  const { posts, total, totalPages } = await getPosts(undefined, page)

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* 헤더 */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
            커뮤니티 게시판
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            도구 제안, Q&A, 자유 토론
          </p>
        </div>
        {session?.user && (
          <Link
            href="/board/write"
            className="inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 transition-colors"
          >
            글쓰기
          </Link>
        )}
      </div>

      {/* 카테고리 탭 */}
      <div className="mb-6 flex gap-2 border-b border-gray-200 dark:border-gray-700">
        <Link
          href="/board"
          className="px-4 py-2 text-sm font-medium text-indigo-600 border-b-2 border-indigo-600 dark:text-indigo-400 dark:border-indigo-400"
        >
          전체
        </Link>
        {Object.entries(CATEGORY_LABELS).map(([value, label]) => (
          <Link
            key={value}
            href={`/board/${value}`}
            className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
          >
            {label}
          </Link>
        ))}
      </div>

      {/* 게시글 목록 */}
      {posts.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-12 text-center dark:border-gray-800 dark:bg-gray-900">
          <p className="text-gray-500 dark:text-gray-400">아직 게시글이 없습니다.</p>
          {session?.user && (
            <Link
              href="/board/write"
              className="mt-4 inline-block text-sm font-medium text-indigo-600 hover:underline dark:text-indigo-400"
            >
              첫 번째 게시글을 작성해보세요
            </Link>
          )}
        </div>
      ) : (
        <div className="divide-y divide-gray-200 dark:divide-gray-700">
          {posts.map((post) => (
            <article key={post.id} className="py-4">
              <Link href={`/board/${post.category}/${post.id}`} className="group block">
                <div className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 inline-block shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${CATEGORY_COLORS[post.category] ?? ''}`}
                  >
                    {CATEGORY_LABELS[post.category] ?? post.category}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-sm font-medium text-gray-900 group-hover:text-indigo-600 dark:text-gray-100 dark:group-hover:text-indigo-400 transition-colors">
                      {post.title}
                    </h2>
                    <div className="mt-1 flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                      <span>{post.authorName ?? '익명'}</span>
                      <span>·</span>
                      <span>
                        {formatRelativeTime(post.createdAt)}
                      </span>
                      <span>·</span>
                      <span>조회 {post.viewCount}</span>
                      {post.commentCount > 0 && (
                        <>
                          <span>·</span>
                          <span>댓글 {post.commentCount}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      )}

      {/* 페이지네이션 */}
      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-2">
          {page > 1 && (
            <Link
              href={`/board?page=${page - 1}`}
              className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors"
            >
              이전
            </Link>
          )}
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {page} / {totalPages}
          </span>
          {page < totalPages && (
            <Link
              href={`/board?page=${page + 1}`}
              className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors"
            >
              다음
            </Link>
          )}
        </div>
      )}

      {/* 하단 정보 */}
      <p className="mt-4 text-center text-xs text-gray-400 dark:text-gray-600">
        전체 {total}개 게시글
      </p>
    </div>
  )
}
