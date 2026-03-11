/**
 * Home page
 * Displays hero section and tool grid
 *
 * @MX:NOTE - 로그인 사용자에게 최근 사용 및 즐겨찾기 섹션 표시
 */
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { auth } from '@/lib/auth'
import ToolCard from '@/components/tools/ToolCard'
import RecentToolsSection from '@/components/tools/RecentToolsSection'
import { TOOLS_REGISTRY, getToolBySlug } from '@/lib/tools'
import { getUserHistory } from '@/lib/actions/history'
import { getUserFavorites } from '@/lib/actions/favorites'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'DG Web Tools - 개발자를 위한 무료 온라인 도구',
}

export default async function HomePage() {
  const session = await auth()
  const userId = session?.user?.id

  // 로그인된 경우 최근 사용 및 즐겨찾기 로드
  let recentTools: typeof TOOLS_REGISTRY = []
  let favoriteTools: typeof TOOLS_REGISTRY = []

  if (userId) {
    const [history, favorites] = await Promise.all([
      getUserHistory(userId, 5),
      getUserFavorites(userId),
    ])

    // 중복 제거하고 slug로 도구 정보 가져오기
    recentTools = [
      ...new Set(history.map((h) => h.toolSlug)),
    ]
      .map((slug) => getToolBySlug(slug))
      .filter((tool): tool is typeof TOOLS_REGISTRY[number] => tool !== undefined)

    favoriteTools = favorites
      .map((f) => getToolBySlug(f.toolSlug))
      .filter((tool): tool is typeof TOOLS_REGISTRY[number] => tool !== undefined)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Hero section */}
      <section className="mb-16 text-center">
        <div className="mb-4 inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
          무료 개발자 도구 플랫폼
        </div>
        <h1
          className={cn(
            'text-4xl font-bold tracking-tight sm:text-5xl',
            'text-gray-900 dark:text-gray-100'
          )}
        >
          개발자를 위한
          <br />
          <span className="text-indigo-600 dark:text-indigo-400">
            무료 온라인 도구
          </span>
        </h1>
        <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
          코드 포매팅, 해시 생성, JSON 검증 등
          <br className="sm:hidden" />
          {' '}개발 작업에 필요한 모든 도구를 한 곳에서
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            href="/tools"
            className={cn(
              'inline-flex items-center gap-2 rounded-lg px-5 py-2.5',
              'bg-indigo-600 text-sm font-medium text-white',
              'hover:bg-indigo-700',
              'dark:bg-indigo-500 dark:hover:bg-indigo-600',
              'transition-colors duration-200'
            )}
          >
            모든 도구 보기
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Recent tools (logged-in: DB-based, logged-out: localStorage-based) */}
      {recentTools.length > 0 ? (
        <section className="mb-12">
          <h2 className="mb-6 text-xl font-semibold text-gray-900 dark:text-gray-100">
            최근 사용
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {recentTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>
      ) : (
        /* 비로그인 사용자: localStorage 기반 최근 본 도구 */
        !userId && <RecentToolsSection />
      )}

      {/* Favorites (logged-in only) */}
      {favoriteTools.length > 0 && (
        <section className="mb-12">
          <h2 className="mb-6 text-xl font-semibold text-gray-900 dark:text-gray-100">
            즐겨찾기
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {favoriteTools.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </section>
      )}

      {/* Tools grid */}
      <section>
        <h2 className="mb-6 text-xl font-semibold text-gray-900 dark:text-gray-100">
          개발자 도구
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {TOOLS_REGISTRY.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      </section>
    </div>
  )
}
