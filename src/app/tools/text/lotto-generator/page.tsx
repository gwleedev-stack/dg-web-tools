'use client'

/**
 * Lotto Generator Tool Page
 *
 * @MX:NOTE - 로또 번호 생성기, 무작위 번호 추첨
 */
import { useState, useCallback } from 'react'
import { toast } from 'sonner'
import ToolLayout from '@/components/tools/ToolLayout'
import { generateLottoNumbers, generateMultipleLotto } from '@/lib/tools/lotto-generator'
import { useToolHistory } from '@/hooks/useToolHistory'
import { Slider } from '@/components/ui/slider'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export default function LottoGeneratorPage() {
  const [count, setCount] = useState(5)
  const [results, setResults] = useState<ReturnType<typeof generateMultipleLotto>>([])

  // 사용 기록 저장 훅
  useToolHistory('lotto-generator')

  // 번호 생성 핸들러
  const handleGenerate = useCallback(() => {
    const newResults = generateMultipleLotto(count)
    setResults(newResults)
  }, [count])

  // 복사 핸들러
  const handleCopy = async (numbers: number[]) => {
    try {
      await navigator.clipboard.writeText(numbers.join(', '))
      toast.success('번호가 복사되었습니다')
    } catch {
      toast.error('복사에 실패했습니다')
    }
  }

  // 전체 복사 핸들러
  const handleCopyAll = async () => {
    const text = results.map(r => r.numbers.join(', ')).join('\n')
    try {
      await navigator.clipboard.writeText(text)
      toast.success('모든 번호가 복사되었습니다')
    } catch {
      toast.error('복사에 실패했습니다')
    }
  }

  return (
    <ToolLayout
      title="로또 번호 생성기"
      description="무작위 로또 번호를 생성합니다 (1-45, 6개)"
      toolSlug="lotto-generator"
    >
      <div className="space-y-6">
        {/* 생성 개수 슬라이더 */}
        <Slider
          label="생성 개수"
          min={1}
          max={20}
          value={count}
          onChange={(e) => setCount(Number(e.target.value))}
        />

        {/* 생성 버튼 */}
        <Button onClick={handleGenerate} className="w-full">
          번호 생성
        </Button>

        {/* 생성 결과 */}
        {results.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                생성된 번호 ({results.length}세트)
              </h3>
              <Button onClick={handleCopyAll} size="sm" variant="outline">
                전체 복사
              </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {results.map((result, index) => (
                <div
                  key={result.id}
                  className="space-y-3 rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      세트 {index + 1}
                    </span>
                    <Button
                      onClick={() => handleCopy(result.numbers)}
                      size="xs"
                      variant="outline"
                    >
                      복사
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {result.numbers.map((num, numIndex) => (
                      <div
                        key={numIndex}
                        className={cn(
                          'flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white',
                          num <= 10 && 'bg-yellow-500',
                          num > 10 && num <= 20 && 'bg-blue-500',
                          num > 20 && num <= 30 && 'bg-red-500',
                          num > 30 && num <= 40 && 'bg-gray-600',
                          num > 40 && 'bg-green-500'
                        )}
                      >
                        {num}
                      </div>
                    ))}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    생성 시간: {new Date(result.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  )
}
