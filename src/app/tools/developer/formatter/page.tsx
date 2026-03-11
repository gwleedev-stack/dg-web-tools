'use client'

/**
 * 코드 포매터 도구 페이지
 *
 * @MX:NOTE - Prettier 기반 코드 포맷팅, 동적 임포트로 번들 크기 최적화
 */
import { useState, useCallback } from 'react'
import { toast } from 'sonner'
import ToolLayout from '@/components/tools/ToolLayout'
import type { FormatterLanguage } from '@/lib/tools/formatter'
import { copyToClipboard } from '@/lib/utils/clipboard'
import { useToolHistory } from '@/hooks/useToolHistory'

export default function FormatterPage() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [language, setLanguage] = useState<FormatterLanguage>('javascript')
  const [tabWidth, setTabWidth] = useState<2 | 4>(2)
  const [isLoading, setIsLoading] = useState(false)

  // 사용 기록 저장 훅
  useToolHistory('formatter')

  // 포맷 버튼 핸들러
  const handleFormat = useCallback(async () => {
    if (!input.trim()) return

    setIsLoading(true)
    setOutput('')

    try {
      // Prettier 번들 크기로 인한 동적 임포트
      const { formatCode } = await import('@/lib/tools/formatter')
      const result = await formatCode(input, language, tabWidth)

      if (result.error) {
        toast.error(result.error)
        return
      }

      setOutput(result.output)
    } catch (err) {
      const msg = err instanceof Error ? err.message : '포맷팅에 실패했습니다'
      toast.error(msg)
    } finally {
      setIsLoading(false)
    }
  }, [input, language, tabWidth])

  // 복사 핸들러
  const handleCopy = async () => {
    if (!output) return
    try {
      await copyToClipboard(output)
      toast.success('클립보드에 복사되었습니다')
    } catch {
      toast.error('복사에 실패했습니다')
    }
  }

  return (
    <ToolLayout
      title="코드 포매터"
      description="HTML, CSS, JS, JSON 코드를 자동으로 정렬합니다"
      toolSlug="formatter"
    >
      <div className="space-y-4">
        {/* 옵션 섹션 */}
        <div className="flex flex-wrap items-center gap-4">
          {/* 언어 선택 */}
          <div className="flex items-center gap-2">
            <label
              htmlFor="formatter-lang"
              className="text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              언어:
            </label>
            <select
              id="formatter-lang"
              value={language}
              onChange={(e) => setLanguage(e.target.value as FormatterLanguage)}
              className="rounded border border-gray-300 px-2 py-1 text-sm dark:border-gray-700 dark:bg-gray-900"
            >
              <option value="html">HTML</option>
              <option value="css">CSS</option>
              <option value="javascript">JavaScript</option>
              <option value="json">JSON</option>
            </select>
          </div>

          {/* 탭 너비 선택 */}
          <div className="flex items-center gap-2">
            <label
              htmlFor="tab-width"
              className="text-sm text-gray-600 dark:text-gray-400"
            >
              탭 너비:
            </label>
            <select
              id="tab-width"
              value={tabWidth}
              onChange={(e) => setTabWidth(Number(e.target.value) as 2 | 4)}
              className="rounded border border-gray-300 px-2 py-1 text-sm dark:border-gray-700 dark:bg-gray-900"
            >
              <option value={2}>2</option>
              <option value={4}>4</option>
            </select>
          </div>
        </div>

        {/* 입력 */}
        <div>
          <label
            htmlFor="formatter-input"
            className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            코드 입력
          </label>
          <textarea
            id="formatter-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="포맷팅할 코드를 붙여넣으세요"
            aria-label="포맷팅할 코드 입력"
            className="w-full rounded-lg border border-gray-300 bg-white p-3 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            rows={12}
          />
        </div>

        {/* 포맷 버튼 */}
        <button
          onClick={handleFormat}
          disabled={!input.trim() || isLoading}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {isLoading ? '포맷팅 중...' : '포맷'}
        </button>

        {/* 출력 */}
        {output && (
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">결과</span>
              <button
                onClick={handleCopy}
                className="rounded border border-gray-300 px-2 py-1 text-xs text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
              >
                복사
              </button>
            </div>
            <pre className="overflow-auto rounded-lg border border-gray-200 bg-gray-50 p-3 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              {output}
            </pre>
          </div>
        )}
      </div>
    </ToolLayout>
  )
}
