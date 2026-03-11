/**
 * 게시글 작성 페이지 (로그인 필수)
 * SPEC: SPEC-TOOLS-001 Phase 4 - Community Board
 *
 * @MX:NOTE - 비로그인 사용자는 로그인 페이지로 리다이렉트
 */
import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import WritePostForm from './WritePostForm'

export const metadata: Metadata = {
  title: '게시글 작성 - 게시판',
  description: '커뮤니티 게시판에 새 글을 작성합니다',
}

export default async function WritePage() {
  const session = await auth()

  if (!session?.user) {
    redirect('/api/auth/signin')
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
          게시글 작성
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          도구 제안, Q&A, 자유 토론 등 커뮤니티와 소통해보세요
        </p>
      </div>
      <WritePostForm />
    </div>
  )
}
