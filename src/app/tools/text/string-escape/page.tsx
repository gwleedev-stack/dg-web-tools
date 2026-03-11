'use client'

/**
 * 문자 이스케이프 도구 페이지
 *
 * @MX:NOTE - HTML, JavaScript, SQL 이스케이프/언이스케이프, 300ms 디바운스 적용
 */
import { useState } from 'react'
import { toast } from 'sonner'
import ToolLayout from '@/components/tools/ToolLayout'
import {
  escapeHTML,
  unescapeHTML,
  escapeJavaScript,
  unescapeJavaScript,
  escapeSQL,
  unescapeSQL,
} from '@/lib/tools/string-escape'
import { copyToClipboard } from '@/lib/utils/clipboard'
import { useDebounce } from '@/hooks/useDebounce'
import { useToolHistory } from '@/hooks/useToolHistory'

type EscapeType = 'html' | 'javascript' | 'sql'

export default function StringEscapePage() {
  const [input, setInput] = useState('')
  const [escapeType, setEscapeType] = useState<EscapeType>('html')

  // 사용 기록 저장 훅
  useToolHistory('string-escape')

  // 300ms 디바운스로 실시간 처리
  const debouncedInput = useDebounce(input, 300)

  // 결과 계산
  const getResults = () => {
    if (!debouncedInput) return { escaped: '', unescaped: '' }

    const escaped = (() => {
      switch (escapeType) {
        case 'html':
          return escapeHTML(debouncedInput)
        case 'javascript':
          return escapeJavaScript(debouncedInput)
        case 'sql':
          return escapeSQL(debouncedInput)
        default:
          return ''
      }
    })()

    const unescaped = (() => {
      switch (escapeType) {
        case 'html':
          return unescapeHTML(debouncedInput)
        case 'javascript':
          return unescapeJavaScript(debouncedInput)
        case 'sql':
          return unescapeSQL(debouncedInput)
        default:
          return ''
      }
    })()

    return { escaped, unescaped }
  }

  const { escaped, unescaped } = getResults()

  // 복사 핸들러
  const handleCopy = async (value: string, label: string) => {
    if (!value) return
    try {
      await copyToClipboard(value)
      toast.success(`${label}가 클립보드에 복사되었습니다`)
    } catch {
      toast.error('복사에 실패했습니다')
    }
  }

  return (
    <ToolLayout
      title="문자 이스케이프"
      description="HTML, JavaScript, SQL 이스케이프/언이스케이프를 제공합니다"
      toolSlug="string-escape"
    >
      <div className="space-y-4">
        {/* 타입 선택 */}
        <div className="flex items-center gap-2">
          <label
            htmlFor="escape-type"
            className="text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            타입:
          </label>
          <select
            id="escape-type"
            value={escapeType}
            onChange={(e) => setEscapeType(e.target.value as EscapeType)}
            className="rounded border border-gray-300 px-2 py-1 text-sm dark:border-gray-700 dark:bg-gray-900"
          >
            <option value="html">HTML</option>
            <option value="javascript">JavaScript</option>
            <option value="sql">SQL</option>
          </select>
        </div>

        {/* 입력 */}
        <div>
          <label
            htmlFor="escape-input"
            className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            입력
          </label>
          <textarea
            id="escape-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="이스케이프/언이스케이프할 텍스트를 입력하세요"
            aria-label="이스케이프/언이스케이프할 텍스트 입력"
            className="w-full rounded-lg border border-gray-300 bg-white p-3 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            rows={6}
          />
        </div>

        {/* 이스케이프 결과 */}
        {escaped && (
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                이스케이프 결과
              </span>
              <button
                onClick={() => handleCopy(escaped, '이스케이프 결과')}
                className="rounded border border-gray-300 px-2 py-1 text-xs text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
              >
                복사
              </button>
            </div>
            <pre className="overflow-auto rounded-lg border border-gray-200 bg-gray-50 p-3 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              {escaped}
            </pre>
          </div>
        )}

        {/* 언이스케이프 결과 */}
        {unescaped && (
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                언이스케이프 결과
              </span>
              <button
                onClick={() => handleCopy(unescaped, '언이스케이프 결과')}
                className="rounded border border-gray-300 px-2 py-1 text-xs text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
              >
                복사
              </button>
            </div>
            <pre className="overflow-auto rounded-lg border border-gray-200 bg-gray-50 p-3 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              {unescaped}
            </pre>
          </div>
        )}
      </div>
    </ToolLayout>
  )
}
