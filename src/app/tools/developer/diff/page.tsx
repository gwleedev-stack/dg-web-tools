'use client'

/**
 * 코드 비교(Diff) 도구 페이지
 *
 * @MX:NOTE - 두 텍스트 비교, 추가/삭제 라인 시각적 표시
 */
import { useState, useCallback } from 'react'
import { toast } from 'sonner'
import ToolLayout from '@/components/tools/ToolLayout'
import { computeDiff, getDiffStats, type DiffPart } from '@/lib/tools/diff'
import { copyToClipboard } from '@/lib/utils/clipboard'
import { useToolHistory } from '@/hooks/useToolHistory'

// 뷰 모드 타입
type ViewMode = 'inline' | 'side-by-side'

export default function DiffPage() {
  const [original, setOriginal] = useState('')
  const [modified, setModified] = useState('')
  const [viewMode, setViewMode] = useState<ViewMode>('inline')

  // 사용 기록 저장 훅
  useToolHistory('diff')

  // Diff 계산
  const diffResult = original || modified ? computeDiff(original, modified) : null
  const stats = diffResult ? getDiffStats(diffResult.parts) : null

  // Diff 파트 렌더링 헬퍼
  const renderDiffPart = (part: DiffPart, index: number) => {
    const lines = part.value.split('\n').filter((_, i, arr) => i < arr.length - 1 || part.value.endsWith('\n') || arr.length === 1)

    if (part.added) {
      return lines.map((line, lineIdx) => (
        <div key={`${index}-${lineIdx}`} className="bg-green-100 dark:bg-green-900/30">
          <span className="select-none text-green-600 dark:text-green-400">+ </span>
          {line}
        </div>
      ))
    } else if (part.removed) {
      return lines.map((line, lineIdx) => (
        <div key={`${index}-${lineIdx}`} className="bg-red-100 dark:bg-red-900/30">
          <span className="select-none text-red-600 dark:text-red-400">- </span>
          {line}
        </div>
      ))
    } else {
      return lines.map((line, lineIdx) => (
        <div key={`${index}-${lineIdx}`}>
          <span className="select-none text-gray-400">  </span>
          {line}
        </div>
      ))
    }
  }

  // 결과 텍스트 생성 (복사용)
  const getResultText = useCallback(() => {
    if (!diffResult) return ''
    return diffResult.parts
      .map((part) => {
        const prefix = part.added ? '+ ' : part.removed ? '- ' : '  '
        return part.value
          .split('\n')
          .filter((line) => line.length > 0)
          .map((line) => prefix + line)
          .join('\n')
      })
      .join('\n')
  }, [diffResult])

  // 복사 핸들러
  const handleCopy = async () => {
    const text = getResultText()
    if (!text) return
    try {
      await copyToClipboard(text)
      toast.success('클립보드에 복사되었습니다')
    } catch {
      toast.error('복사에 실패했습니다')
    }
  }

  return (
    <ToolLayout
      title="코드 비교"
      description="두 텍스트의 차이점을 시각적으로 비교합니다"
      toolSlug="diff"
    >
      <div className="space-y-4">
        {/* 뷰 모드 선택 */}
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('inline')}
            aria-pressed={viewMode === 'inline'}
            className={`rounded px-3 py-1 text-sm ${
              viewMode === 'inline'
                ? 'bg-blue-600 text-white'
                : 'border border-gray-300 text-gray-700 dark:border-gray-700 dark:text-gray-300'
            }`}
          >
            인라인
          </button>
          <button
            onClick={() => setViewMode('side-by-side')}
            aria-pressed={viewMode === 'side-by-side'}
            className={`rounded px-3 py-1 text-sm ${
              viewMode === 'side-by-side'
                ? 'bg-blue-600 text-white'
                : 'border border-gray-300 text-gray-700 dark:border-gray-700 dark:text-gray-300'
            }`}
          >
            나란히 보기
          </button>
        </div>

        {/* 입력 섹션 */}
        <div className={viewMode === 'side-by-side' ? 'grid grid-cols-2 gap-4' : 'space-y-4'}>
          <div>
            <label
              htmlFor="diff-original"
              className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              원본
            </label>
            <textarea
              id="diff-original"
              value={original}
              onChange={(e) => setOriginal(e.target.value)}
              placeholder="원본 텍스트를 입력하세요"
              aria-label="비교할 원본 텍스트"
              className="w-full rounded-lg border border-gray-300 bg-white p-3 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              rows={8}
            />
          </div>
          <div>
            <label
              htmlFor="diff-modified"
              className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              수정본
            </label>
            <textarea
              id="diff-modified"
              value={modified}
              onChange={(e) => setModified(e.target.value)}
              placeholder="수정된 텍스트를 입력하세요"
              aria-label="비교할 수정 텍스트"
              className="w-full rounded-lg border border-gray-300 bg-white p-3 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              rows={8}
            />
          </div>
        </div>

        {/* 통계 및 결과 */}
        {diffResult && stats && (
          <div>
            {/* 통계 */}
            <div className="mb-2 flex items-center justify-between">
              <div className="flex gap-4 text-sm">
                <span className="text-green-600 dark:text-green-400">
                  +{stats.added} 추가
                </span>
                <span className="text-red-600 dark:text-red-400">
                  -{stats.removed} 삭제
                </span>
              </div>
              <button
                onClick={handleCopy}
                className="rounded border border-gray-300 px-2 py-1 text-xs text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
              >
                복사
              </button>
            </div>

            {/* Diff 결과 */}
            <div className="overflow-auto rounded-lg border border-gray-200 bg-gray-50 p-3 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              {diffResult.parts.flatMap((part, index) => renderDiffPart(part, index))}
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  )
}
