'use client'

/**
 * Unix 타임스탬프 변환기 도구 페이지
 *
 * @MX:NOTE - Unix 타임스탬프와 날짜/시간 양방향 변환, 300ms 디바운스 적용
 */
import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import ToolLayout from '@/components/tools/ToolLayout'
import {
  timestampToDateTime,
  dateTimeToTimestamp,
  getCurrentTimestamp,
} from '@/lib/tools/unix-timestamp'
import { copyToClipboard } from '@/lib/utils/clipboard'
import { useDebounce } from '@/hooks/useDebounce'
import { useToolHistory } from '@/hooks/useToolHistory'

export default function UnixTimestampPage() {
  const [timestampInput, setTimestampInput] = useState('')
  const [dateTimeInput, setDateTimeInput] = useState('')
  const [currentTimestamp, setCurrentTimestamp] = useState<number>(0)

  // 사용 기록 저장 훅
  useToolHistory('unix-timestamp')

  // 현재 타임스탬프 업데이트 (초마다)
  useEffect(() => {
    const updateCurrentTimestamp = () => {
      setCurrentTimestamp(getCurrentTimestamp())
    }
    updateCurrentTimestamp()
    const interval = setInterval(updateCurrentTimestamp, 1000)
    return () => clearInterval(interval)
  }, [])

  // 300ms 디바운스로 실시간 처리
  const debouncedTimestamp = useDebounce(timestampInput, 300)
  const debouncedDateTime = useDebounce(dateTimeInput, 300)

  // 변환 결과
  const dateTimeResult = timestampToDateTime(debouncedTimestamp)
  const timestampResult = dateTimeToTimestamp(debouncedDateTime)

  // 복사 핸들러
  const handleCopy = async (value: string | number, label: string) => {
    if (!value) return
    try {
      await copyToClipboard(String(value))
      toast.success(`${label}가 클립보드에 복사되었습니다`)
    } catch {
      toast.error('복사에 실패했습니다')
    }
  }

  // 현재 타임스탬프 사용 핸들러
  const handleUseCurrentTimestamp = () => {
    const ts = getCurrentTimestamp()
    setTimestampInput(String(ts))
  }

  // 현재 시간 사용 핸들러
  const handleUseCurrentDateTime = () => {
    const now = new Date()
    setDateTimeInput(now.toISOString())
  }

  return (
    <ToolLayout
      title="Unix 타임스탬프 변환기"
      description="Unix 타임스탬프와 날짜/시간을 양방향 변환합니다"
      toolSlug="unix-timestamp"
    >
      <div className="space-y-6">
        {/* 현재 타임스탬프 표시 */}
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-950">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-blue-900 dark:text-blue-100">
                현재 타임스탬프
              </div>
              <div className="text-2xl font-mono text-blue-700 dark:text-blue-300">
                {currentTimestamp}
              </div>
            </div>
            <button
              onClick={() => handleCopy(String(currentTimestamp), '현재 타임스탬프')}
              className="rounded border border-blue-300 bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700 hover:bg-blue-200 dark:border-blue-700 dark:bg-blue-900 dark:text-blue-300 dark:hover:bg-blue-800"
            >
              복사
            </button>
          </div>
        </div>

        {/* 타임스탬프 → 날짜/시간 변환 */}
        <div>
          <h3 className="mb-3 text-sm font-medium text-gray-700 dark:text-gray-300">
            타임스탬프 → 날짜/시간
          </h3>
          <div className="space-y-3">
            <div className="flex gap-2">
              <input
                type="text"
                value={timestampInput}
                onChange={(e) => setTimestampInput(e.target.value)}
                placeholder="Unix 타임스탬프 입력"
                aria-label="Unix 타임스탬프 입력"
                className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              />
              <button
                onClick={handleUseCurrentTimestamp}
                className="rounded border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
              >
                현재 사용
              </button>
            </div>
            {dateTimeResult && (
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    ISO 8601 형식:
                  </span>
                  <button
                    onClick={() => handleCopy(dateTimeResult, '날짜/시간')}
                    className="rounded border border-gray-300 px-2 py-1 text-xs text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
                  >
                    복사
                  </button>
                </div>
                <input
                  type="text"
                  value={dateTimeResult}
                  readOnly
                  aria-label="날짜/시간 결과"
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                />
              </div>
            )}
          </div>
        </div>

        {/* 날짜/시간 → 타임스탬프 변환 */}
        <div>
          <h3 className="mb-3 text-sm font-medium text-gray-700 dark:text-gray-300">
            날짜/시간 → 타임스탬프
          </h3>
          <div className="space-y-3">
            <div className="flex gap-2">
              <input
                type="text"
                value={dateTimeInput}
                onChange={(e) => setDateTimeInput(e.target.value)}
                placeholder="ISO 8601 형식 (예: 2024-01-01T00:00:00Z)"
                aria-label="날짜/시간 입력"
                className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              />
              <button
                onClick={handleUseCurrentDateTime}
                className="rounded border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
              >
                현재 사용
              </button>
            </div>
            {timestampResult && (
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Unix 타임스탬프:
                  </span>
                  <button
                    onClick={() => handleCopy(String(timestampResult), '타임스탬프')}
                    className="rounded border border-gray-300 px-2 py-1 text-xs text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
                  >
                    복사
                  </button>
                </div>
                <input
                  type="text"
                  value={String(timestampResult)}
                  readOnly
                  aria-label="타임스탬프 결과"
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-2 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </ToolLayout>
  )
}
