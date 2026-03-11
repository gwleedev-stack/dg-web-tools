/**
 * 게시글 수정 페이지
 * SPEC: SPEC-TOOLS-001 Phase 4 - Community Board
 */
import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import { getPostById } from '@/lib/actions/board'
import { auth } from '@/lib/auth'
import EditPostForm from './EditPostForm'

interface EditPageProps {
  params: Promise<{ category: string; id: string }>
}

export async function generateMetadata({ params }: EditPageProps): Promise<Metadata> {
  const { id } = await params
  const post = await getPostById(id)
  return {
    title: post ? `'${post.title}' 수정` : '게시글 수정',
  }
}

export default async function EditPostPage({ params }: EditPageProps) {
  const { category, id } = await params
  const [post, session] = await Promise.all([getPostById(id), auth()])

  if (!post) {
    notFound()
  }

  if (!session?.user) {
    redirect('/api/auth/signin')
  }

  // 작성자가 아니면 상세 페이지로 리다이렉트
  if (session.user.id !== post.userId) {
    redirect(`/board/${category}/${id}`)
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
          게시글 수정
        </h1>
      </div>
      <EditPostForm
        postId={id}
        category={category}
        initialTitle={post.title}
        initialContent={post.content}
      />
    </div>
  )
}
