'use client'

/**
 * HTTP 상태코드 레퍼런스 페이지
 *
 * @MX:NOTE - 상태코드 목록 표시 및 실시간 검색, 카테고리별 색상 구분
 */
import { useState, useMemo } from 'react'
import ToolLayout from '@/components/tools/ToolLayout'
import { getHttpStatuses, searchHttpStatuses } from '@/lib/tools/http-status'
import type { HttpStatus } from '@/lib/tools/http-status'
import { useToolHistory } from '@/hooks/useToolHistory'

/**
 * 카테고리별 색상 클래스
 */
const CATEGORY_COLORS: Record<HttpStatus['category'], string> = {
  '1xx': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
  '2xx': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
  '3xx': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
  '4xx': 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
  '5xx': 'bg-red-200 text-red-900 dark:bg-red-900/50 dark:text-red-200',
}

const CATEGORY_BORDER_COLORS: Record<HttpStatus['category'], string> = {
  '1xx': 'border-l-blue-400',
  '2xx': 'border-l-green-400',
  '3xx': 'border-l-yellow-400',
  '4xx': 'border-l-red-400',
  '5xx': 'border-l-red-600',
}

const CATEGORY_LABELS: Record<HttpStatus['category'], string> = {
  '1xx': '정보',
  '2xx': '성공',
  '3xx': '리다이렉션',
  '4xx': '클라이언트 오류',
  '5xx': '서버 오류',
}

export default function HttpStatusCodesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<HttpStatus['category'] | 'all'>('all')

  useToolHistory('http-status-codes')

  const allStatuses = getHttpStatuses()

  const filteredStatuses = useMemo(() => {
    let statuses = searchQuery ? searchHttpStatuses(searchQuery) : allStatuses
    if (selectedCategory !== 'all') {
      statuses = statuses.filter((s) => s.category === selectedCategory)
    }
    return statuses
  }, [searchQuery, selectedCategory, allStatuses])

  const categories: Array<HttpStatus['category']> = ['1xx', '2xx', '3xx', '4xx', '5xx']

  return (
    <ToolLayout
      title="HTTP 상태코드 레퍼런스"
      description="HTTP 상태 코드 목록과 설명을 제공합니다"
      toolSlug="http-status-codes"
    >
      <div className="space-y-4">
        {/* 검색 입력 */}
        <div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="코드 번호, 이름으로 검색... (예: 404, Not Found)"
            aria-label="HTTP 상태코드 검색"
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          />
        </div>

        {/* 카테고리 필터 */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              selectedCategory === 'all'
                ? 'bg-gray-800 text-white dark:bg-gray-200 dark:text-gray-900'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
            }`}
          >
            전체
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                selectedCategory === cat
                  ? CATEGORY_COLORS[cat]
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
              }`}
            >
              {cat} {CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>

        {/* 검색 결과 수 */}
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {filteredStatuses.length}개의 상태코드
        </p>

        {/* 상태코드 목록 */}
        <div className="space-y-2">
          {filteredStatuses.length === 0 ? (
            <div className="py-8 text-center text-sm text-gray-500 dark:text-gray-400">
              검색 결과가 없습니다
            </div>
          ) : (
            filteredStatuses.map((status) => (
              <div
                key={status.code}
                className={`rounded-lg border border-gray-200 border-l-4 bg-white p-4 dark:border-gray-700 dark:bg-gray-900 ${CATEGORY_BORDER_COLORS[status.category]}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-bold tabular-nums text-gray-900 dark:text-gray-100">
                      {status.code}
                    </span>
                    <div>
                      <span className="font-medium text-gray-800 dark:text-gray-200">
                        {status.name}
                      </span>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${CATEGORY_COLORS[status.category]}`}
                  >
                    {status.category}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                  {status.description}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </ToolLayout>
  )
}
