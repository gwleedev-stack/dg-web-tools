'use client'

/**
 * MIME 타입 레퍼런스 페이지
 *
 * @MX:NOTE - MIME 타입 목록 표시 및 실시간 검색, 카테고리별 그룹핑
 */
import { useState, useMemo } from 'react'
import ToolLayout from '@/components/tools/ToolLayout'
import { getMimeTypes, searchMimeTypes } from '@/lib/tools/mime-types'
import type { MimeType, MimeCategory } from '@/lib/tools/mime-types'
import { useToolHistory } from '@/hooks/useToolHistory'

/**
 * 카테고리별 색상 클래스
 */
const CATEGORY_COLORS: Record<MimeCategory, string> = {
  text: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
  image: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
  audio: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
  video: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300',
  application: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
}

const CATEGORY_LABELS: Record<MimeCategory, string> = {
  text: '텍스트',
  image: '이미지',
  audio: '오디오',
  video: '비디오',
  application: '애플리케이션',
}

export default function MimeTypesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<MimeCategory | 'all'>('all')

  useToolHistory('mime-types')

  const allMimeTypes = getMimeTypes()

  const filteredMimeTypes = useMemo(() => {
    let types = searchQuery ? searchMimeTypes(searchQuery) : allMimeTypes
    if (selectedCategory !== 'all') {
      types = types.filter((m) => m.category === selectedCategory)
    }
    return types
  }, [searchQuery, selectedCategory, allMimeTypes])

  const categories: MimeCategory[] = ['text', 'image', 'audio', 'video', 'application']

  return (
    <ToolLayout
      title="MIME 타입 레퍼런스"
      description="파일 확장자별 MIME 타입을 검색합니다"
      toolSlug="mime-types"
    >
      <div className="space-y-4">
        {/* 검색 입력 */}
        <div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="MIME 타입 또는 확장자로 검색... (예: .html, image/png, pdf)"
            aria-label="MIME 타입 검색"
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
              {CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>

        {/* 검색 결과 수 */}
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {filteredMimeTypes.length}개의 MIME 타입
        </p>

        {/* MIME 타입 목록 */}
        <div className="space-y-2">
          {filteredMimeTypes.length === 0 ? (
            <div className="py-8 text-center text-sm text-gray-500 dark:text-gray-400">
              검색 결과가 없습니다
            </div>
          ) : (
            filteredMimeTypes.map((mimeType: MimeType) => (
              <div
                key={mimeType.mimeType}
                className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <code className="break-all font-mono text-sm font-medium text-gray-900 dark:text-gray-100">
                      {mimeType.mimeType}
                    </code>
                    {mimeType.extensions.length > 0 && (
                      <div className="mt-1 flex flex-wrap gap-1">
                        {mimeType.extensions.map((ext) => (
                          <span
                            key={ext}
                            className="rounded bg-gray-100 px-1.5 py-0.5 font-mono text-xs text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                          >
                            {ext}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${CATEGORY_COLORS[mimeType.category]}`}
                  >
                    {CATEGORY_LABELS[mimeType.category]}
                  </span>
                </div>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                  {mimeType.description}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </ToolLayout>
  )
}
