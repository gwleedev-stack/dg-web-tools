'use client'

/**
 * XML 포매터 도구 페이지
 *
 * @MX:NOTE - 클라이언트 사이드 XML 포맷팅, 유효성 검사 및 최소화 지원
 */
import { useState, useCallback } from 'react'
import { toast } from 'sonner'
import ToolLayout from '@/components/tools/ToolLayout'
import { formatXml, minifyXml, validateXml } from '@/lib/tools/xml-formatter'
import { copyToClipboard } from '@/lib/utils/clipboard'

export default function XmlFormatterPage() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [indentSize, setIndentSize] = useState(2)

  // 입력 변경 핸들러
  const handleInputChange = useCallback((value: string) => {
    setInput(value)
    if (!value.trim()) {
      setOutput('')
    }
  }, [])

  // 유효성 상태 계산
  const validationStatus = input.trim() ? validateXml(input) : null

  const handleFormat = useCallback(() => {
    if (!input.trim()) return

    const result = formatXml(input, indentSize)
    if (result.error) {
      toast.error(result.error)
      return
    }
    setOutput(result.output)
  }, [input, indentSize])

  const handleMinify = useCallback(() => {
    if (!input.trim()) return

    const result = minifyXml(input)
    if (result.error) {
      toast.error(result.error)
      return
    }
    setOutput(result.output)
  }, [input])

  const handleCopy = useCallback(async () => {
    if (!output) return
    try {
      await copyToClipboard(output)
      toast.success('클립보드에 복사되었습니다')
    } catch {
      toast.error('복사에 실패했습니다')
    }
  }, [output])

  return (
    <ToolLayout
      title="XML 포매터"
      description="XML을 보기 좋게 포맷하거나 최소화합니다."
      toolSlug="xml-formatter"
    >
      <div className="space-y-4">
        {/* 입력 섹션 */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label htmlFor="xml-input" className="text-sm font-medium text-gray-700 dark:text-gray-300">
              XML 입력
            </label>
            {validationStatus && (
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  validationStatus.valid
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                }`}
              >
                {validationStatus.valid ? '유효' : '유효하지 않음'}
              </span>
            )}
          </div>
          <textarea
            id="xml-input"
            value={input}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder="<root><child>value</child></root>"
            aria-label="XML 입력"
            className="w-full rounded-lg border border-gray-300 bg-white p-3 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            rows={10}
          />
        </div>

        {/* 옵션 및 버튼 섹션 */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <label htmlFor="indent-select" className="text-sm text-gray-600 dark:text-gray-400">
              들여쓰기:
            </label>
            <select
              id="indent-select"
              value={indentSize}
              onChange={(e) => setIndentSize(Number(e.target.value))}
              className="rounded border border-gray-300 px-2 py-1 text-sm dark:border-gray-700 dark:bg-gray-900"
            >
              <option value={2}>2 스페이스</option>
              <option value={4}>4 스페이스</option>
            </select>
          </div>

          <button
            onClick={handleFormat}
            disabled={!input.trim()}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            포맷
          </button>

          <button
            onClick={handleMinify}
            disabled={!input.trim()}
            className="rounded-lg bg-gray-600 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 disabled:opacity-50"
          >
            최소화
          </button>
        </div>

        {/* 출력 섹션 */}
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
