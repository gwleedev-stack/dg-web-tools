'use client'

/**
 * 인코더/디코더 도구 페이지
 *
 * @MX:NOTE - Base64, URL, HTML 엔티티 인코딩/디코딩, 300ms 디바운스 적용
 */
import { useState } from 'react'
import { toast } from 'sonner'
import ToolLayout from '@/components/tools/ToolLayout'
import {
  base64Encode,
  base64Decode,
  urlEncode,
  urlDecode,
  htmlEntitiesEncode,
  htmlEntitiesDecode,
} from '@/lib/tools/encoder'
import { copyToClipboard } from '@/lib/utils/clipboard'
import { useDebounce } from '@/hooks/useDebounce'
import { useToolHistory } from '@/hooks/useToolHistory'

// 인코딩 타입
type EncodingType = 'base64' | 'url' | 'html'
// 방향
type Direction = 'encode' | 'decode'

export default function EncoderPage() {
  const [input, setInput] = useState('')
  const [encodingType, setEncodingType] = useState<EncodingType>('base64')
  const [direction, setDirection] = useState<Direction>('encode')

  // 사용 기록 저장 훅
  useToolHistory('encoder')

  // 300ms 디바운스로 실시간 처리
  const debouncedInput = useDebounce(input, 300)

  // 결과 계산
  const getResult = (): string => {
    if (!debouncedInput) return ''

    try {
      switch (encodingType) {
        case 'base64':
          return direction === 'encode'
            ? base64Encode(debouncedInput)
            : base64Decode(debouncedInput)
        case 'url':
          return direction === 'encode'
            ? urlEncode(debouncedInput)
            : urlDecode(debouncedInput)
        case 'html':
          return direction === 'encode'
            ? htmlEntitiesEncode(debouncedInput)
            : htmlEntitiesDecode(debouncedInput)
        default:
          return ''
      }
    } catch {
      return ''
    }
  }

  const result = getResult()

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
      title="인코더/디코더"
      description="Base64, URL 인코딩을 변환합니다"
      toolSlug="encoder"
    >
      <div className="space-y-4">
        {/* 옵션 섹션 */}
        <div className="flex flex-wrap gap-4">
          {/* 인코딩 타입 선택 */}
          <div className="flex items-center gap-2">
            <label
              htmlFor="encoding-type"
              className="text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              타입:
            </label>
            <select
              id="encoding-type"
              value={encodingType}
              onChange={(e) => setEncodingType(e.target.value as EncodingType)}
              className="rounded border border-gray-300 px-2 py-1 text-sm dark:border-gray-700 dark:bg-gray-900"
            >
              <option value="base64">Base64</option>
              <option value="url">URL</option>
              <option value="html">HTML 엔티티</option>
            </select>
          </div>

          {/* 방향 선택 */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setDirection('encode')}
              aria-pressed={direction === 'encode'}
              className={`rounded px-3 py-1 text-sm ${
                direction === 'encode'
                  ? 'bg-blue-600 text-white'
                  : 'border border-gray-300 text-gray-700 dark:border-gray-700 dark:text-gray-300'
              }`}
            >
              인코딩
            </button>
            <button
              onClick={() => setDirection('decode')}
              aria-pressed={direction === 'decode'}
              className={`rounded px-3 py-1 text-sm ${
                direction === 'decode'
                  ? 'bg-blue-600 text-white'
                  : 'border border-gray-300 text-gray-700 dark:border-gray-700 dark:text-gray-300'
              }`}
            >
              디코딩
            </button>
          </div>
        </div>

        {/* 입력 */}
        <div>
          <label
            htmlFor="encoder-input"
            className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            입력
          </label>
          <textarea
            id="encoder-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="변환할 텍스트를 입력하세요"
            aria-label="인코딩/디코딩할 텍스트 입력"
            className="w-full rounded-lg border border-gray-300 bg-white p-3 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            rows={6}
          />
        </div>

        {/* 출력 */}
        {result && (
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
              {result}
            </pre>
          </div>
        )}
      </div>
    </ToolLayout>
  )
}
