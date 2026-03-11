'use client'

/**
 * 랜덤 문자열 생성기 도구 페이지
 *
 * @MX:NOTE - 다양한 문자셋 옵션, 길이 1-1000, 300ms 디바운스 적용
 */
import { useState } from 'react'
import { toast } from 'sonner'
import ToolLayout from '@/components/tools/ToolLayout'
import { generateRandomString, type RandomStringOptions } from '@/lib/tools/random-string'
import { copyToClipboard } from '@/lib/utils/clipboard'
import { useToolHistory } from '@/hooks/useToolHistory'

export default function RandomStringPage() {
  const [length, setLength] = useState(16)
  const [options, setOptions] = useState<RandomStringOptions>({
    includeUppercase: true,
    includeLowercase: true,
    includeNumbers: true,
    includeSpecialChars: false,
  })
  const [result, setResult] = useState('')

  // 사용 기록 저장 훅
  useToolHistory('random-string')

  // 옵션 변경 핸들러
  const handleOptionChange = (key: keyof RandomStringOptions) => {
    setOptions((prev) => {
      const newOptions = { ...prev, [key]: !prev[key] }

      // 모든 옵션이 해제되지 않도록 확인
      if (
        !newOptions.includeUppercase &&
        !newOptions.includeLowercase &&
        !newOptions.includeNumbers &&
        !newOptions.includeSpecialChars
      ) {
        toast.error('최소 하나의 문자 유형을 선택해야 합니다')
        return prev
      }

      return newOptions
    })
  }

  // 길이 변경 핸들러
  const handleLengthChange = (value: string) => {
    const newLength = parseInt(value, 10)
    if (isNaN(newLength)) return

    if (newLength < 1) {
      setLength(1)
    } else if (newLength > 1000) {
      setLength(1000)
    } else {
      setLength(newLength)
    }
  }

  // 생성 핸들러
  const handleGenerate = () => {
    try {
      const newString = generateRandomString(length, options)
      setResult(newString)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : '생성에 실패했습니다')
    }
  }

  // 복사 핸들러
  const handleCopy = async () => {
    if (!result) return
    try {
      await copyToClipboard(result)
      toast.success('클립보드에 복사되었습니다')
    } catch {
      toast.error('복사에 실패했습니다')
    }
  }

  return (
    <ToolLayout
      title="랜덤 문자열 생성기"
      description="지정된 길이와 문자셋으로 랜덤 문자열을 생성합니다"
      toolSlug="random-string"
    >
      <div className="space-y-6">
        {/* 길이 입력 */}
        <div>
          <label
            htmlFor="length-input"
            className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            길이: {length}
          </label>
          <input
            id="length-input"
            type="number"
            min="1"
            max="1000"
            value={length}
            onChange={(e) => handleLengthChange(e.target.value)}
            aria-label="랜덤 문자열 길이 입력"
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          />
          <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
            최소 1, 최대 1000
          </p>
        </div>

        {/* 문자셋 옵션 */}
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-900">
          <h3 className="mb-3 text-sm font-medium text-gray-700 dark:text-gray-300">
            문자셋 옵션
          </h3>
          <div className="space-y-2">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={options.includeUppercase}
                onChange={() => handleOptionChange('includeUppercase')}
                aria-label="대문자 포함"
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                대문자 (A-Z)
              </span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={options.includeLowercase}
                onChange={() => handleOptionChange('includeLowercase')}
                aria-label="소문자 포함"
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                소문자 (a-z)
              </span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={options.includeNumbers}
                onChange={() => handleOptionChange('includeNumbers')}
                aria-label="숫자 포함"
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">숫자 (0-9)</span>
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={options.includeSpecialChars}
                onChange={() => handleOptionChange('includeSpecialChars')}
                aria-label="특수 문자 포함"
                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                특수 문자 (!@#$%^&*...)
              </span>
            </label>
          </div>
        </div>

        {/* 생성 버튼 */}
        <button
          onClick={handleGenerate}
          className="w-full rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          생성
        </button>

        {/* 결과 */}
        {result && (
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                결과 ({result.length}자)
              </span>
              <button
                onClick={handleCopy}
                className="rounded border border-gray-300 px-2 py-1 text-xs text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
              >
                복사
              </button>
            </div>
            <pre className="overflow-auto break-all rounded-lg border border-gray-200 bg-gray-50 p-3 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              {result}
            </pre>
          </div>
        )}
      </div>
    </ToolLayout>
  )
}
