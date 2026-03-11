'use client'

/**
 * 슬러그 생성기 도구 페이지
 *
 * @MX:NOTE - 한국어 로마자화, URL-friendly 슬러그 변환, 300ms 디바운스 적용
 */
import { useState } from 'react'
import { toast } from 'sonner'
import ToolLayout from '@/components/tools/ToolLayout'
import { generateSlug } from '@/lib/tools/slug-generator'
import { copyToClipboard } from '@/lib/utils/clipboard'
import { useDebounce } from '@/hooks/useDebounce'
import { useToolHistory } from '@/hooks/useToolHistory'

export default function SlugGeneratorPage() {
  const [input, setInput] = useState('')

  // 사용 기록 저장 훅
  useToolHistory('slug-generator')

  // 300ms 디바운스로 실시간 처리
  const debouncedInput = useDebounce(input, 300)

  // 슬러그 생성
  const slug = generateSlug(debouncedInput)

  // 복사 핸들러
  const handleCopy = async () => {
    if (!slug) return
    try {
      await copyToClipboard(slug)
      toast.success('클립보드에 복사되었습니다')
    } catch {
      toast.error('복사에 실패했습니다')
    }
  }

  return (
    <ToolLayout
      title="슬러그 생성기"
      description="URL-friendly 슬러그를 생성합니다 (한국어 지원)"
      toolSlug="slug-generator"
    >
      <div className="space-y-4">
        {/* 입력 */}
        <div>
          <label
            htmlFor="slug-input"
            className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            입력 텍스트
          </label>
          <textarea
            id="slug-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="슬러그로 변환할 텍스트를 입력하세요"
            aria-label="슬러그 변환할 텍스트 입력"
            className="w-full rounded-lg border border-gray-300 bg-white p-3 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            rows={6}
          />
        </div>

        {/* 결과 */}
        {slug && (
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                슬러그 결과
              </span>
              <button
                onClick={handleCopy}
                className="rounded border border-gray-300 px-2 py-1 text-xs text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
              >
                복사
              </button>
            </div>
            <pre className="overflow-auto break-all rounded-lg border border-gray-200 bg-gray-50 p-3 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              {slug}
            </pre>
          </div>
        )}
      </div>
    </ToolLayout>
  )
}
