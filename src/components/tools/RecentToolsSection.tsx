/**
 * RecentToolsSection 컴포넌트
 * localStorage에서 최근 본 도구를 로드하여 표시 (비로그인 사용자용)
 *
 * @MX:NOTE - 로그인 사용자는 DB 기반 히스토리를 사용, 이 컴포넌트는 비로그인용
 */
'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import ToolCard from './ToolCard'
import { useRecentTools } from '@/hooks/useRecentTools'
import { getToolBySlug } from '@/lib/tools'
import type { Tool } from '@/types/tools'

export default function RecentToolsSection() {
  const { recentTools } = useRecentTools(6)
  const [tools, setTools] = useState<Tool[]>([])

  useEffect(() => {
    const resolved = recentTools
      .map((slug) => getToolBySlug(slug))
      .filter((t): t is Tool => t !== undefined)
    setTools(resolved)
  }, [recentTools])

  if (tools.length === 0) return null

  return (
    <section className="mb-12">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
          최근 본 도구
        </h2>
        <Link
          href="/tools"
          className="text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
        >
          모두 보기
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {tools.map((tool) => (
          <ToolCard key={tool.slug} tool={tool} />
        ))}
      </div>
    </section>
  )
}
