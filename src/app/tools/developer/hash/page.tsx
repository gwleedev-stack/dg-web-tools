'use client'

/**
 * 해시 생성기 도구 페이지
 *
 * @MX:NOTE - MD5, SHA-1, SHA-256, SHA-512, bcrypt 해시 생성
 * @MX:NOTE - bcrypt는 비동기이며 느림 - 로딩 인디케이터 표시
 */
import { useState, useCallback } from 'react'
import { toast } from 'sonner'
import ToolLayout from '@/components/tools/ToolLayout'
import { md5, sha256, sha512, bcryptHash } from '@/lib/tools/hash'
import { copyToClipboard } from '@/lib/utils/clipboard'
import { useToolHistory } from '@/hooks/useToolHistory'

// 해시 알고리즘 타입
type HashAlgorithm = 'md5' | 'sha256' | 'sha512' | 'bcrypt'

export default function HashPage() {
  const [input, setInput] = useState('')
  const [algorithm, setAlgorithm] = useState<HashAlgorithm>('sha256')
  const [bcryptRounds, setBcryptRounds] = useState(10)
  const [result, setResult] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // 사용 기록 저장 훅
  useToolHistory('hash')

  // 해시 생성 핸들러
  const handleHash = useCallback(async () => {
    if (!input) return

    setIsLoading(true)
    setResult('')

    try {
      let hashResult: string

      switch (algorithm) {
        case 'md5':
          hashResult = md5(input)
          break
        case 'sha256':
          hashResult = await sha256(input)
          break
        case 'sha512':
          hashResult = await sha512(input)
          break
        case 'bcrypt':
          hashResult = await bcryptHash(input, bcryptRounds)
          break
        default:
          hashResult = ''
      }

      setResult(hashResult)
    } catch (err) {
      const msg = err instanceof Error ? err.message : '해시 생성에 실패했습니다'
      toast.error(msg)
    } finally {
      setIsLoading(false)
    }
  }, [input, algorithm, bcryptRounds])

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
      title="해시 생성기"
      description="MD5, SHA-256, bcrypt 등 해시를 생성합니다"
      toolSlug="hash"
    >
      <div className="space-y-4">
        {/* 알고리즘 선택 */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <label
              htmlFor="hash-algorithm"
              className="text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              알고리즘:
            </label>
            <select
              id="hash-algorithm"
              value={algorithm}
              onChange={(e) => setAlgorithm(e.target.value as HashAlgorithm)}
              className="rounded border border-gray-300 px-2 py-1 text-sm dark:border-gray-700 dark:bg-gray-900"
            >
              <option value="md5">MD5</option>
              <option value="sha256">SHA-256</option>
              <option value="sha512">SHA-512</option>
              <option value="bcrypt">bcrypt</option>
            </select>
          </div>

          {/* bcrypt 라운드 슬라이더 */}
          {algorithm === 'bcrypt' && (
            <div className="flex items-center gap-2">
              <label
                htmlFor="bcrypt-rounds"
                className="text-sm text-gray-600 dark:text-gray-400"
              >
                라운드: {bcryptRounds}
              </label>
              <input
                id="bcrypt-rounds"
                type="range"
                min={4}
                max={12}
                value={bcryptRounds}
                onChange={(e) => setBcryptRounds(Number(e.target.value))}
                className="w-24"
              />
            </div>
          )}
        </div>

        {/* 입력 */}
        <div>
          <label
            htmlFor="hash-input"
            className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            해시할 텍스트
          </label>
          <textarea
            id="hash-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="해시를 생성할 텍스트를 입력하세요"
            aria-label="해시할 텍스트 입력"
            className="w-full rounded-lg border border-gray-300 bg-white p-3 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            rows={5}
          />
        </div>

        {/* 해시 생성 버튼 */}
        <button
          onClick={handleHash}
          disabled={!input || isLoading}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {isLoading ? '생성 중...' : '해시 생성'}
        </button>

        {/* 결과 */}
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
            <pre className="overflow-auto rounded-lg border border-gray-200 bg-gray-50 p-3 font-mono text-sm break-all dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              {result}
            </pre>
          </div>
        )}
      </div>
    </ToolLayout>
  )
}
