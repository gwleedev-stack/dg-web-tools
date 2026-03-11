/**
 * Tools listing page
 * 검색, 카테고리 필터, 키보드 단축키 지원
 */
import type { Metadata } from 'next'
import { TOOLS_REGISTRY } from '@/lib/tools'
import ToolsSearchFilter from '@/components/tools/ToolsSearchFilter'

export const metadata: Metadata = {
  title: '모든 도구',
  description: '개발자를 위한 무료 온라인 도구 목록',
}

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
          모든 도구
        </h1>
      </div>

      <ToolsSearchFilter tools={TOOLS_REGISTRY} />
    </div>
  )
}
