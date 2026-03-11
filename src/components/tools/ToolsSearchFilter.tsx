/**
 * ToolsSearchFilter 컴포넌트
 * 도구 목록 페이지의 검색 입력 및 카테고리 필터 탭
 *
 * @MX:NOTE - 'use client' 필수: 검색어 상태 및 키보드 이벤트 처리
 */
'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import ToolCard from './ToolCard'
import { filterTools } from '@/lib/tools'
import type { Tool, ToolCategory } from '@/types/tools'
import { Search, X } from 'lucide-react'

const CATEGORIES: { value: ToolCategory | 'all'; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'developer', label: '개발' },
  { value: 'text', label: '텍스트' },
  { value: 'number', label: '숫자' },
  { value: 'web', label: '웹' },
  { value: 'design', label: '디자인' },
  { value: 'utility', label: '유틸리티' },
]

interface ToolsSearchFilterProps {
  tools: Tool[]
}

export default function ToolsSearchFilter({ tools }: ToolsSearchFilterProps) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<ToolCategory | 'all'>('all')
  const searchRef = useRef<HTMLInputElement>(null)

  const filteredTools = filterTools(tools, query, category)

  // 키보드 단축키: '/' 또는 'Ctrl+K' -> 검색창 포커스
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    // Ctrl+K 또는 Cmd+K
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault()
      searchRef.current?.focus()
      return
    }

    // '/' 단축키 (입력 필드 포커스 중이면 무시)
    const activeTag = document.activeElement?.tagName
    if (e.key === '/' && activeTag !== 'INPUT' && activeTag !== 'TEXTAREA') {
      e.preventDefault()
      searchRef.current?.focus()
    }
  }, [])

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  // Escape 키 -> 검색어 초기화
  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setQuery('')
      searchRef.current?.blur()
    }
  }

  return (
    <div>
      {/* 검색 입력 */}
      <div className="relative mb-4">
        <Search
          className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
          aria-hidden="true"
        />
        <input
          ref={searchRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleSearchKeyDown}
          placeholder="도구 검색... (/ 또는 Ctrl+K)"
          aria-label="도구 검색"
          className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-10 pr-10 text-sm text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100 dark:placeholder-gray-500 dark:focus:border-indigo-400 dark:focus:ring-indigo-400"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            aria-label="검색어 지우기"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* 카테고리 필터 탭 */}
      <div
        role="tablist"
        aria-label="카테고리 필터"
        className="mb-6 flex flex-wrap gap-2"
      >
        {CATEGORIES.map((cat) => (
          <button
            key={cat.value}
            role="tab"
            aria-selected={category === cat.value}
            type="button"
            onClick={() => setCategory(cat.value)}
            className={[
              'rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
              category === cat.value
                ? 'bg-indigo-600 text-white dark:bg-indigo-500'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700',
            ].join(' ')}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* 결과 카운트 */}
      <p className="mb-4 text-sm text-gray-500 dark:text-gray-400">
        {query || category !== 'all' ? (
          <>
            <span className="font-medium text-gray-900 dark:text-gray-100">
              {filteredTools.length}
            </span>
            개의 도구
            {query && (
              <>
                {' '}
                &ldquo;<span className="text-indigo-600 dark:text-indigo-400">{query}</span>&rdquo; 검색 결과
              </>
            )}
          </>
        ) : (
          <>총 {tools.length}개의 도구 사용 가능</>
        )}
      </p>

      {/* 도구 그리드 또는 빈 상태 */}
      {filteredTools.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredTools.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Search className="mb-4 h-12 w-12 text-gray-300 dark:text-gray-600" aria-hidden="true" />
          <p className="text-base font-medium text-gray-900 dark:text-gray-100">
            검색 결과가 없습니다
          </p>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            다른 키워드나 카테고리로 검색해 보세요
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('')
              setCategory('all')
            }}
            className="mt-4 text-sm font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            전체 도구 보기
          </button>
        </div>
      )}
    </div>
  )
}
