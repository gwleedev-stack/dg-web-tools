'use client'

/**
 * CSV 뷰어 도구 페이지
 *
 * @MX:NOTE - 클라이언트 사이드 CSV 파싱, 테이블 표시 및 행/열 수 표시
 */
import { useState, useCallback } from 'react'
import { toast } from 'sonner'
import ToolLayout from '@/components/tools/ToolLayout'
import { parseCsv } from '@/lib/tools/csv-viewer'

export default function CsvViewerPage() {
  const [input, setInput] = useState('')
  const [hasHeader, setHasHeader] = useState(true)
  const [delimiter, setDelimiter] = useState(',')
  const [parseResult, setParseResult] = useState<{
    headers: string[]
    rows: string[][]
    rowCount: number
    columnCount: number
  } | null>(null)

  const handleParse = useCallback(() => {
    if (!input.trim()) return

    const result = parseCsv(input, {
      header: hasHeader,
      delimiter: delimiter || ',',
    })

    if (result.error) {
      toast.error(result.error)
      return
    }

    setParseResult(result)
  }, [input, hasHeader, delimiter])

  const handleClear = useCallback(() => {
    setInput('')
    setParseResult(null)
  }, [])

  return (
    <ToolLayout
      title="CSV 뷰어"
      description="CSV 파일을 테이블 형태로 시각화합니다."
      toolSlug="csv-viewer"
    >
      <div className="space-y-4">
        {/* 입력 섹션 */}
        <div>
          <label htmlFor="csv-input" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
            CSV 입력
          </label>
          <textarea
            id="csv-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="name,age,city&#10;John,30,Seoul&#10;Alice,25,Busan"
            aria-label="CSV 입력"
            className="w-full rounded-lg border border-gray-300 bg-white p-3 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            rows={8}
          />
        </div>

        {/* 옵션 및 버튼 섹션 */}
        <div className="flex flex-wrap items-center gap-4">
          <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <input
              type="checkbox"
              checked={hasHeader}
              onChange={(e) => setHasHeader(e.target.checked)}
              className="rounded"
            />
            첫 행을 헤더로 사용
          </label>

          <div className="flex items-center gap-2">
            <label htmlFor="delimiter-select" className="text-sm text-gray-600 dark:text-gray-400">
              구분자:
            </label>
            <select
              id="delimiter-select"
              value={delimiter}
              onChange={(e) => setDelimiter(e.target.value)}
              className="rounded border border-gray-300 px-2 py-1 text-sm dark:border-gray-700 dark:bg-gray-900"
            >
              <option value=",">쉼표 (,)</option>
              <option value=";">세미콜론 (;)</option>
              <option value="\t">탭</option>
              <option value="|">파이프 (|)</option>
            </select>
          </div>

          <button
            onClick={handleParse}
            disabled={!input.trim()}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            파싱
          </button>

          <button
            onClick={handleClear}
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            초기화
          </button>
        </div>

        {/* 결과 테이블 */}
        {parseResult && (
          <div>
            {/* 통계 */}
            <div className="mb-3 flex gap-4 text-sm text-gray-600 dark:text-gray-400">
              <span>행: {parseResult.rowCount}개</span>
              <span>열: {parseResult.columnCount}개</span>
            </div>

            {/* 테이블 */}
            <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                {parseResult.headers.length > 0 && (
                  <thead className="bg-gray-50 dark:bg-gray-800">
                    <tr>
                      <th className="px-3 py-2 text-left text-xs font-medium text-gray-400">#</th>
                      {parseResult.headers.map((header, idx) => (
                        <th
                          key={idx}
                          className="px-3 py-2 text-left text-xs font-medium uppercase tracking-wider text-gray-600 dark:text-gray-300"
                        >
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                )}
                <tbody className="divide-y divide-gray-200 bg-white dark:divide-gray-700 dark:bg-gray-900">
                  {parseResult.rows.map((row, rowIdx) => (
                    <tr key={rowIdx} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                      <td className="px-3 py-2 text-xs text-gray-400">{rowIdx + 1}</td>
                      {row.map((cell, cellIdx) => (
                        <td
                          key={cellIdx}
                          className="px-3 py-2 text-sm text-gray-900 dark:text-gray-100"
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  )
}
