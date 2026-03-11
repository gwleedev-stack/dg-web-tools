/**
 * 카테고리별 게시글 목록 페이지
 * SPEC: SPEC-TOOLS-001 Phase 4 - Community Board
 */
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPosts } from '@/lib/actions/board'
import { auth } from '@/lib/auth'
import { formatRelativeTime } from '@/lib/date-utils'

const VALID_CATEGORIES = ['suggestion', 'qa', 'free'] as const
type ValidCategory = (typeof VALID_CATEGORIES)[number]

const CATEGORY_LABELS: Record<ValidCategory, string> = {
  suggestion: '도구 제안',
  qa: 'Q&A',
  free: '자유게시판',
}

const CATEGORY_COLORS: Record<ValidCategory, string> = {
  suggestion: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  qa: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  free: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400',
}

interface CategoryPageProps {
  params: Promise<{ category: string }>
  searchParams: Promise<{ page?: string }>
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params
  if (!VALID_CATEGORIES.includes(category as ValidCategory)) {
    return { title: '게시판' }
  }
  const label = CATEGORY_LABELS[category as ValidCategory]
  return {
    title: `${label} - 게시판`,
    description: `${label} 게시글 목록`,
  }
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
  const { category } = await params
  const searchParamsResolved = await searchParams
  const page = Number(searchParamsResolved.page) || 1
  const session = await auth()

  // 유효하지 않은 카테고리 처리
  if (!VALID_CATEGORIES.includes(category as ValidCategory)) {
    notFound()
  }

  const validCategory = category as ValidCategory
  const { posts, total, totalPages } = await getPosts(validCategory, page)

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* 헤더 */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
            {CATEGORY_LABELS[validCategory]}
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            <Link href="/board" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
              게시판
            </Link>
            {' > '}
            {CATEGORY_LABELS[validCategory]}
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
          className="px-4 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
        >
          전체
        </Link>
        {VALID_CATEGORIES.map((cat) => (
          <Link
            key={cat}
            href={`/board/${cat}`}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              cat === validCategory
                ? 'border-b-2 border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400'
                : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
            }`}
          >
            {CATEGORY_LABELS[cat]}
          </Link>
        ))}
      </div>

      {/* 게시글 목록 */}
      {posts.length === 0 ? (
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-12 text-center dark:border-gray-800 dark:bg-gray-900">
          <p className="text-gray-500 dark:text-gray-400">
            {CATEGORY_LABELS[validCategory]}에 게시글이 없습니다.
          </p>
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
                    className={`mt-0.5 inline-block shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${CATEGORY_COLORS[post.category as ValidCategory] ?? ''}`}
                  >
                    {CATEGORY_LABELS[post.category as ValidCategory] ?? post.category}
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
              href={`/board/${category}?page=${page - 1}`}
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
              href={`/board/${category}?page=${page + 1}`}
              className="rounded-lg border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors"
            >
              다음
            </Link>
          )}
        </div>
      )}

      <p className="mt-4 text-center text-xs text-gray-400 dark:text-gray-600">
        전체 {total}개 게시글
      </p>
    </div>
  )
}
