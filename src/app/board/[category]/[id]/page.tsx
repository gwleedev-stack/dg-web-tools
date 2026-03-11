/**
 * 게시글 상세 페이지
 * SPEC: SPEC-TOOLS-001 Phase 4 - Community Board
 *
 * @MX:NOTE - 조회수는 서버 컴포넌트 렌더링 시점에 증가
 */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPostById, getComments, incrementViewCount } from '@/lib/actions/board'
import { auth } from '@/lib/auth'
import { formatDate } from '@/lib/date-utils'
import DeletePostButton from './DeletePostButton'
import CommentSection from './CommentSection'

const CATEGORY_LABELS: Record<string, string> = {
  suggestion: '도구 제안',
  qa: 'Q&A',
  free: '자유게시판',
}

interface PostDetailPageProps {
  params: Promise<{ category: string; id: string }>
}

export async function generateMetadata({ params }: PostDetailPageProps): Promise<Metadata> {
  const { id } = await params
  const post = await getPostById(id)
  if (!post) {
    return { title: '게시글을 찾을 수 없습니다' }
  }
  return {
    title: post.title,
    description: post.content.slice(0, 150),
  }
}

export default async function PostDetailPage({ params }: PostDetailPageProps) {
  const { category, id } = await params
  const [post, comments, session] = await Promise.all([
    getPostById(id),
    getComments(id),
    auth(),
  ])

  if (!post) {
    notFound()
  }

  // 조회수 증가 (비동기, 결과 무시)
  void incrementViewCount(id)

  const isAuthor = session?.user?.id === post.userId

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      {/* 브레드크럼 */}
      <nav className="mb-6 text-sm text-gray-500 dark:text-gray-400">
        <Link href="/board" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
          게시판
        </Link>
        {' > '}
        <Link
          href={`/board/${category}`}
          className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
        >
          {CATEGORY_LABELS[category] ?? category}
        </Link>
      </nav>

      {/* 게시글 헤더 */}
      <article className="rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900">
        <header className="mb-6">
          <div className="mb-3 flex items-center gap-2">
            <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-medium text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400">
              {CATEGORY_LABELS[post.category] ?? post.category}
            </span>
          </div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            {post.title}
          </h1>
          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center gap-2">
                {post.authorImage && (
                  <img
                    src={post.authorImage}
                    alt={post.authorName ?? ''}
                    className="h-6 w-6 rounded-full"
                  />
                )}
                <span>{post.authorName ?? '익명'}</span>
              </div>
              <span>·</span>
              <time dateTime={post.createdAt.toISOString()}>
                {formatDate(post.createdAt)}
              </time>
              <span>·</span>
              <span>조회 {post.viewCount}</span>
            </div>
            {isAuthor && (
              <div className="flex items-center gap-2">
                <Link
                  href={`/board/${category}/${id}/edit`}
                  className="text-sm font-medium text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-indigo-400 transition-colors"
                >
                  수정
                </Link>
                <DeletePostButton postId={id} category={category} />
              </div>
            )}
          </div>
        </header>

        {/* 게시글 내용 */}
        <div className="prose prose-sm dark:prose-invert max-w-none">
          <p className="whitespace-pre-wrap text-sm text-gray-700 dark:text-gray-300">
            {post.content}
          </p>
        </div>
      </article>

      {/* 댓글 섹션 */}
      <CommentSection
        postId={id}
        initialComments={comments}
        currentUserId={session?.user?.id}
        isLoggedIn={!!session?.user}
      />
    </div>
  )
}
