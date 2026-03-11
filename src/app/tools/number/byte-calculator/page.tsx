'use client'

/**
 * 바이트 단위 계산기 도구 페이지
 *
 * @MX:NOTE - Bytes, KB, MB, GB, TB 단위 변환, 300ms 디바운스 적용
 */
import { useState } from 'react'
import { toast } from 'sonner'
import ToolLayout from '@/components/tools/ToolLayout'
import { convertBytes } from '@/lib/tools/byte-calculator'
import { copyToClipboard } from '@/lib/utils/clipboard'
import { useDebounce } from '@/hooks/useDebounce'
import { useToolHistory } from '@/hooks/useToolHistory'

export default function ByteCalculatorPage() {
  const [input, setInput] = useState('')

  // 사용 기록 저장 훅
  useToolHistory('byte-calculator')

  // 300ms 디바운스로 실시간 처리
  const debouncedInput = useDebounce(input, 300)

  // 변환 결과
  const result = convertBytes(parseInt(debouncedInput, 10) || 0)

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

  // 포맷된 값 생성
  const formatValue = (value: number): string => {
    if (value === 0) return '0'
    if (value < 0.000001 && value > 0) return value.toExponential(6)
    if (value > 1000000000) return value.toLocaleString()
    return value.toString()
  }

  return (
    <ToolLayout
      title="바이트 단위 계산기"
      description="Bytes, KB, MB, GB, TB 단위를 변환합니다"
      toolSlug="byte-calculator"
    >
      <div className="space-y-4">
        {/* 입력 */}
        <div>
          <label
            htmlFor="byte-input"
            className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            입력 (Bytes)
          </label>
          <input
            id="byte-input"
            type="number"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="바이트 값을 입력하세요"
            aria-label="바이트 값 입력"
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          />
        </div>

        {/* 결과 */}
        <div className="space-y-3">
          {/* Bytes */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Bytes (B)
              </span>
              <button
                onClick={() => handleCopy(String(result.bytes), 'Bytes')}
                className="rounded border border-gray-300 px-2 py-1 text-xs text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
              >
                복사
              </button>
            </div>
            <input
              type="text"
              value={result.bytes.toLocaleString()}
              readOnly
              aria-label="Bytes 결과"
              className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>

          {/* KB */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Kilobytes (KB)
              </span>
              <button
                onClick={() => handleCopy(formatValue(result.kb), 'KB')}
                className="rounded border border-gray-300 px-2 py-1 text-xs text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
              >
                복사
              </button>
            </div>
            <input
              type="text"
              value={formatValue(result.kb)}
              readOnly
              aria-label="KB 결과"
              className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>

          {/* MB */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Megabytes (MB)
              </span>
              <button
                onClick={() => handleCopy(formatValue(result.mb), 'MB')}
                className="rounded border border-gray-300 px-2 py-1 text-xs text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
              >
                복사
              </button>
            </div>
            <input
              type="text"
              value={formatValue(result.mb)}
              readOnly
              aria-label="MB 결과"
              className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>

          {/* GB */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Gigabytes (GB)
              </span>
              <button
                onClick={() => handleCopy(formatValue(result.gb), 'GB')}
                className="rounded border border-gray-300 px-2 py-1 text-xs text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
              >
                복사
              </button>
            </div>
            <input
              type="text"
              value={formatValue(result.gb)}
              readOnly
              aria-label="GB 결과"
              className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>

          {/* TB */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Terabytes (TB)
              </span>
              <button
                onClick={() => handleCopy(formatValue(result.tb), 'TB')}
                className="rounded border border-gray-300 px-2 py-1 text-xs text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
              >
                복사
              </button>
            </div>
            <input
              type="text"
              value={formatValue(result.tb)}
              readOnly
              aria-label="TB 결과"
              className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
        </div>
      </div>
    </ToolLayout>
  )
}
