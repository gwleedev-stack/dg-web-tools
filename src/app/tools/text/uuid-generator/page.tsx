'use client'

/**
 * UUID/ULID 생성기 도구 페이지
 *
 * @MX:NOTE - UUID v4, v7, ULID 생성 및 복사 기능, 300ms 디바운스 적용
 */
import { useState } from 'react'
import { toast } from 'sonner'
import ToolLayout from '@/components/tools/ToolLayout'
import {
  generateUUIDv4,
  generateUUIDv7,
  generateULID,
  validateUUIDv4,
  validateUUIDv7,
  validateULID,
} from '@/lib/tools/uuid-generator'
import { copyToClipboard } from '@/lib/utils/clipboard'
import { useDebounce } from '@/hooks/useDebounce'
import { useToolHistory } from '@/hooks/useToolHistory'

export default function UUIDGeneratorPage() {
  const [uuidv4, setUuidv4] = useState('')
  const [uuidv7, setUuidv7] = useState('')
  const [ulid, setUlid] = useState('')
  const [customInput, setCustomInput] = useState('')

  // 사용 기록 저장 훅
  useToolHistory('uuid-generator')

  // UUID/ULID 생성 핸들러
  const handleGenerateUUIDv4 = () => {
    const newUUID = generateUUIDv4()
    setUuidv4(newUUID)
  }

  const handleGenerateUUIDv7 = () => {
    const newUUID = generateUUIDv7()
    setUuidv7(newUUID)
  }

  const handleGenerateULID = () => {
    const newULID = generateULID()
    setUlid(newULID)
  }

  const handleGenerateAll = () => {
    handleGenerateUUIDv4()
    handleGenerateUUIDv7()
    handleGenerateULID()
  }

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

  // 300ms 디바운스로 실시간 검증
  const debouncedInput = useDebounce(customInput, 300)

  // 검증 결과
  const validationResults = {
    uuidv4: validateUUIDv4(debouncedInput),
    uuidv7: validateUUIDv7(debouncedInput),
    ulid: validateULID(debouncedInput),
  }

  return (
    <ToolLayout
      title="UUID/ULID 생성기"
      description="UUID v4, v7, ULID을 생성하고 복사합니다"
      toolSlug="uuid-generator"
    >
      <div className="space-y-6">
        {/* 생성 버튼 섹션 */}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleGenerateAll}
            className="rounded bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            모두 생성
          </button>
          <button
            onClick={handleGenerateUUIDv4}
            className="rounded border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            UUID v4 생성
          </button>
          <button
            onClick={handleGenerateUUIDv7}
            className="rounded border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            UUID v7 생성
          </button>
          <button
            onClick={handleGenerateULID}
            className="rounded border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            ULID 생성
          </button>
        </div>

        {/* UUID v4 결과 */}
        {uuidv4 && (
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">UUID v4</span>
              <button
                onClick={() => handleCopy(uuidv4, 'UUID v4')}
                className="rounded border border-gray-300 px-2 py-1 text-xs text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
              >
                복사
              </button>
            </div>
            <pre className="overflow-auto rounded-lg border border-gray-200 bg-gray-50 p-3 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              {uuidv4}
            </pre>
          </div>
        )}

        {/* UUID v7 결과 */}
        {uuidv7 && (
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">UUID v7</span>
              <button
                onClick={() => handleCopy(uuidv7, 'UUID v7')}
                className="rounded border border-gray-300 px-2 py-1 text-xs text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
              >
                복사
              </button>
            </div>
            <pre className="overflow-auto rounded-lg border border-gray-200 bg-gray-50 p-3 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              {uuidv7}
            </pre>
          </div>
        )}

        {/* ULID 결과 */}
        {ulid && (
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">ULID</span>
              <button
                onClick={() => handleCopy(ulid, 'ULID')}
                className="rounded border border-gray-300 px-2 py-1 text-xs text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
              >
                복사
              </button>
            </div>
            <pre className="overflow-auto rounded-lg border border-gray-200 bg-gray-50 p-3 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              {ulid}
            </pre>
          </div>
        )}

        {/* 검증 섹션 */}
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 dark:border-gray-700 dark:bg-gray-900">
          <h3 className="mb-3 text-sm font-medium text-gray-700 dark:text-gray-300">
            유효성 검사
          </h3>
          <div>
            <label
              htmlFor="validate-input"
              className="mb-2 block text-sm text-gray-600 dark:text-gray-400"
            >
              검증할 UUID/ULID 입력:
            </label>
            <input
              id="validate-input"
              type="text"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder="검증할 UUID 또는 ULID를 입력하세요"
              aria-label="검증할 UUID 또는 ULID 입력"
              className="w-full rounded-lg border border-gray-300 bg-white p-3 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
          </div>
          {customInput && (
            <div className="mt-3 space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">UUID v4:</span>
                {validationResults.uuidv4 ? (
                  <span className="rounded bg-green-100 px-2 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-200">
                    유효함
                  </span>
                ) : (
                  <span className="rounded bg-red-100 px-2 py-0.5 text-xs font-medium text-red-800 dark:bg-red-900 dark:text-red-200">
                    유효하지 않음
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">UUID v7:</span>
                {validationResults.uuidv7 ? (
                  <span className="rounded bg-green-100 px-2 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-200">
                    유효함
                  </span>
                ) : (
                  <span className="rounded bg-red-100 px-2 py-0.5 text-xs font-medium text-red-800 dark:bg-red-900 dark:text-red-200">
                    유효하지 않음
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">ULID:</span>
                {validationResults.ulid ? (
                  <span className="rounded bg-green-100 px-2 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-200">
                    유효함
                  </span>
                ) : (
                  <span className="rounded bg-red-100 px-2 py-0.5 text-xs font-medium text-red-800 dark:bg-red-900 dark:text-red-200">
                    유효하지 않음
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </ToolLayout>
  )
}
