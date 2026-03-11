'use client'

/**
 * 진법 변환기 도구 페이지
 *
 * @MX:NOTE - 2, 8, 10, 16진수 실시간 변환, 300ms 디바운스 적용
 */
import { useState } from 'react'
import { toast } from 'sonner'
import ToolLayout from '@/components/tools/ToolLayout'
import { convertBase } from '@/lib/tools/base-converter'
import { copyToClipboard } from '@/lib/utils/clipboard'
import { useDebounce } from '@/hooks/useDebounce'
import { useToolHistory } from '@/hooks/useToolHistory'

export default function BaseConverterPage() {
  const [input, setInput] = useState('10')

  // 사용 기록 저장 훅
  useToolHistory('base-converter')

  // 300ms 디바운스로 실시간 처리
  const debouncedInput = useDebounce(input, 300)

  // 모든 진법으로 변환
  const conversions = {
    binary: convertBase(debouncedInput, 10, 2),
    octal: convertBase(debouncedInput, 10, 8),
    decimal: convertBase(debouncedInput, 10, 10),
    hexadecimal: convertBase(debouncedInput, 10, 16),
  }

  // 복사 핸들러
  const handleCopy = async (value: string, label: string) => {
    if (!value || value === 'NaN') return
    try {
      await copyToClipboard(value)
      toast.success(`${label}가 클립보드에 복사되었습니다`)
    } catch {
      toast.error('복사에 실패했습니다')
    }
  }

  return (
    <ToolLayout
      title="진법 변환기"
      description="2진수, 8진수, 10진수, 16진수를 변환합니다"
      toolSlug="base-converter"
    >
      <div className="space-y-4">
        {/* 입력 */}
        <div>
          <label
            htmlFor="base-input"
            className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            입력 (10진수)
          </label>
          <input
            id="base-input"
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="변환할 숫자를 입력하세요"
            aria-label="변환할 숫자 입력"
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          />
        </div>

        {/* 2진수 */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              2진수 (Binary)
            </span>
            <button
              onClick={() => handleCopy(conversions.binary, '2진수')}
              className="rounded border border-gray-300 px-2 py-1 text-xs text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
            >
              복사
            </button>
          </div>
          <input
            type="text"
            value={conversions.binary}
            readOnly
            aria-label="2진수 결과"
            className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          />
        </div>

        {/* 8진수 */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              8진수 (Octal)
            </span>
            <button
              onClick={() => handleCopy(conversions.octal, '8진수')}
              className="rounded border border-gray-300 px-2 py-1 text-xs text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
            >
              복사
            </button>
          </div>
          <input
            type="text"
            value={conversions.octal}
            readOnly
            aria-label="8진수 결과"
            className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          />
        </div>

        {/* 10진수 */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              10진수 (Decimal)
            </span>
            <button
              onClick={() => handleCopy(conversions.decimal, '10진수')}
              className="rounded border border-gray-300 px-2 py-1 text-xs text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
            >
              복사
            </button>
          </div>
          <input
            type="text"
            value={conversions.decimal}
            readOnly
            aria-label="10진수 결과"
            className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          />
        </div>

        {/* 16진수 */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              16진수 (Hexadecimal)
            </span>
            <button
              onClick={() => handleCopy(conversions.hexadecimal, '16진수')}
              className="rounded border border-gray-300 px-2 py-1 text-xs text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
            >
              복사
            </button>
          </div>
          <input
            type="text"
            value={conversions.hexadecimal}
            readOnly
            aria-label="16진수 결과"
            className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          />
        </div>
      </div>
    </ToolLayout>
  )
}
