'use client'

/**
 * Case Converter Tool Page
 *
 * @MX:NOTE - 대소문자 변환 기능, 복사 기능, 실시간 변환
 */
import { useState, useCallback } from 'react'
import { toast } from 'sonner'
import ToolLayout from '@/components/tools/ToolLayout'
import {
  convertAllCases,
  type CaseConversionResult,
} from '@/lib/tools/case-converter'
import { copyToClipboard } from '@/lib/utils/clipboard'
import { useToolHistory } from '@/hooks/useToolHistory'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export default function CaseConverterPage() {
  const [input, setInput] = useState('')
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)

  // 사용 기록 저장 훅
  useToolHistory('case-converter')

  // 대소문자 변환 결과 계산
  const result: CaseConversionResult = convertAllCases(input)

  // 복사 핸들러
  const handleCopy = async (text: string, index: number) => {
    if (!text) return
    try {
      await copyToClipboard(text)
      setCopiedIndex(index)
      toast.success('클립보드에 복사되었습니다')
      setTimeout(() => setCopiedIndex(null), 2000)
    } catch {
      toast.error('복사에 실패했습니다')
    }
  }

  return (
    <ToolLayout
      title="대소문자 변환기"
      description="다양한 대소문자 형식으로 텍스트를 변환합니다"
      toolSlug="case-converter"
    >
      <div className="space-y-6">
        {/* 입력 텍스트 영역 */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            입력 텍스트
          </label>
          <Textarea
            placeholder="변환할 텍스트를 입력하세요..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={4}
            className="w-full"
          />
        </div>

        {/* 변환 결과 */}
        {input && (
          <div className="space-y-4">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
              변환 결과
            </h3>

            <div className="grid gap-4 md:grid-cols-2">
              {/* camelCase */}
              <div className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-mono text-gray-500 dark:text-gray-400">
                    camelCase
                  </span>
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={() => handleCopy(result.camelCase, 0)}
                    disabled={!result.camelCase}
                    className="h-6 px-2 text-xs"
                  >
                    {copiedIndex === 0 ? '복사됨' : '복사'}
                  </Button>
                </div>
                <pre className="overflow-x-auto text-sm text-gray-900 dark:text-gray-100">
                  {result.camelCase || '-'}
                </pre>
              </div>

              {/* snake_case */}
              <div className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-mono text-gray-500 dark:text-gray-400">
                    snake_case
                  </span>
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={() => handleCopy(result.snakeCase, 1)}
                    disabled={!result.snakeCase}
                    className="h-6 px-2 text-xs"
                  >
                    {copiedIndex === 1 ? '복사됨' : '복사'}
                  </Button>
                </div>
                <pre className="overflow-x-auto text-sm text-gray-900 dark:text-gray-100">
                  {result.snakeCase || '-'}
                </pre>
              </div>

              {/* kebab-case */}
              <div className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-mono text-gray-500 dark:text-gray-400">
                    kebab-case
                  </span>
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={() => handleCopy(result.kebabCase, 2)}
                    disabled={!result.kebabCase}
                    className="h-6 px-2 text-xs"
                  >
                    {copiedIndex === 2 ? '복사됨' : '복사'}
                  </Button>
                </div>
                <pre className="overflow-x-auto text-sm text-gray-900 dark:text-gray-100">
                  {result.kebabCase || '-'}
                </pre>
              </div>

              {/* PascalCase */}
              <div className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-mono text-gray-500 dark:text-gray-400">
                    PascalCase
                  </span>
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={() => handleCopy(result.pascalCase, 3)}
                    disabled={!result.pascalCase}
                    className="h-6 px-2 text-xs"
                  >
                    {copiedIndex === 3 ? '복사됨' : '복사'}
                  </Button>
                </div>
                <pre className="overflow-x-auto text-sm text-gray-900 dark:text-gray-100">
                  {result.pascalCase || '-'}
                </pre>
              </div>

              {/* SCREAMING_SNAKE_CASE */}
              <div className="rounded-lg border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-900 md:col-span-2">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-mono text-gray-500 dark:text-gray-400">
                    SCREAMING_SNAKE_CASE
                  </span>
                  <Button
                    variant="ghost"
                    size="xs"
                    onClick={() => handleCopy(result.screamingSnakeCase, 4)}
                    disabled={!result.screamingSnakeCase}
                    className="h-6 px-2 text-xs"
                  >
                    {copiedIndex === 4 ? '복사됨' : '복사'}
                  </Button>
                </div>
                <pre className="overflow-x-auto text-sm text-gray-900 dark:text-gray-100">
                  {result.screamingSnakeCase || '-'}
                </pre>
              </div>
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  )
}
