'use client'

/**
 * Contrast Checker Tool Page
 *
 * @MX:NOTE - 색상 대비율 계산기, WCAG 준수 여부 확인
 */
import { useState, useMemo } from 'react'
import ToolLayout from '@/components/tools/ToolLayout'
import {
  calculateContrastRatio,
  getWCAGLevel,
  isWCAGCompliant,
  type TextSize,
} from '@/lib/tools/contrast-checker'
import { useToolHistory } from '@/hooks/useToolHistory'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

export default function ContrastCheckerPage() {
  const [foregroundColor, setForegroundColor] = useState('#000000')
  const [backgroundColor, setBackgroundColor] = useState('#ffffff')
  const [textSize, setTextSize] = useState<TextSize>('normal')

  // 사용 기록 저장 훅
  useToolHistory('contrast-checker')

  // 대비율 계산
  const ratio = useMemo(() => {
    return calculateContrastRatio(foregroundColor, backgroundColor)
  }, [foregroundColor, backgroundColor])

  // WCAG 레벨 확인
  const wcagLevelNormal = useMemo(() => {
    return getWCAGLevel(ratio, 'normal', 'AA')
  }, [ratio])

  const wcagLevelLarge = useMemo(() => {
    return getWCAGLevel(ratio, 'large', 'AA')
  }, [ratio])

  // 준수 여부 확인
  const isCompliantNormalAA = useMemo(() => {
    return isWCAGCompliant(ratio, 'normal', 'AA')
  }, [ratio])

  const isCompliantNormalAAA = useMemo(() => {
    return isWCAGCompliant(ratio, 'normal', 'AAA')
  }, [ratio])

  const isCompliantLargeAA = useMemo(() => {
    return isWCAGCompliant(ratio, 'large', 'AA')
  }, [ratio])

  const isCompliantLargeAAA = useMemo(() => {
    return isWCAGCompliant(ratio, 'large', 'AAA')
  }, [ratio])

  return (
    <ToolLayout
      title="대비율 확인기"
      description="색상 대비율을 계산하고 WCAG 준수 여부를 확인합니다"
      toolSlug="contrast-checker"
    >
      <div className="space-y-6">
        {/* 색상 선택 */}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              텍스트 색상
            </label>
            <div className="flex gap-2">
              <Input
                type="color"
                value={foregroundColor}
                onChange={(e) => setForegroundColor(e.target.value)}
                className="w-12"
              />
              <Input
                type="text"
                value={foregroundColor}
                onChange={(e) => setForegroundColor(e.target.value)}
                placeholder="#000000"
                className="flex-1"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              배경 색상
            </label>
            <div className="flex gap-2">
              <Input
                type="color"
                value={backgroundColor}
                onChange={(e) => setBackgroundColor(e.target.value)}
                className="w-12"
              />
              <Input
                type="text"
                value={backgroundColor}
                onChange={(e) => setBackgroundColor(e.target.value)}
                placeholder="#ffffff"
                className="flex-1"
              />
            </div>
          </div>
        </div>

        {/* 미리보기 */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            미리보기
          </label>
          <div
            className="rounded-lg border border-gray-200 p-6 dark:border-gray-700"
            style={{
              color: foregroundColor,
              backgroundColor,
            }}
          >
            <p className="text-lg">예시 텍스트입니다.</p>
            <p className="text-sm">작은 텍스트입니다.</p>
          </div>
        </div>

        {/* 대비율 */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            대비율: {ratio.toFixed(2)}:1
          </label>
          <div
            className={cn(
              'rounded-full p-4 text-center text-2xl font-bold text-white',
              ratio >= 7 ? 'bg-green-600' : ratio >= 4.5 ? 'bg-yellow-600' : 'bg-red-600'
            )}
          >
            {ratio.toFixed(2)}:1
          </div>
        </div>

        {/* WCAG 준수 여부 */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
            WCAG 2.0 준수 여부
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            {/* 일반 텍스트 */}
            <div className="space-y-2 rounded-lg border border-gray-200 p-4 dark:border-gray-700">
              <h4 className="text-sm font-medium">일반 텍스트 (14px+)</h4>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm">AA (4.5:1)</span>
                  <span
                    className={cn(
                      'rounded px-2 py-1 text-xs font-medium text-white',
                      isCompliantNormalAA ? 'bg-green-600' : 'bg-red-600'
                    )}
                  >
                    {isCompliantNormalAA ? '준수' : '미준수'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">AAA (7:1)</span>
                  <span
                    className={cn(
                      'rounded px-2 py-1 text-xs font-medium text-white',
                      isCompliantNormalAAA ? 'bg-green-600' : 'bg-red-600'
                    )}
                  >
                    {isCompliantNormalAAA ? '준수' : '미준수'}
                  </span>
                </div>
              </div>
            </div>

            {/* 큰 텍스트 */}
            <div className="space-y-2 rounded-lg border border-gray-200 p-4 dark:border-gray-700">
              <h4 className="text-sm font-medium">큰 텍스트 (18px+)</h4>
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-sm">AA (3:1)</span>
                  <span
                    className={cn(
                      'rounded px-2 py-1 text-xs font-medium text-white',
                      isCompliantLargeAA ? 'bg-green-600' : 'bg-red-600'
                    )}
                  >
                    {isCompliantLargeAA ? '준수' : '미준수'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">AAA (4.5:1)</span>
                  <span
                    className={cn(
                      'rounded px-2 py-1 text-xs font-medium text-white',
                      isCompliantLargeAAA ? 'bg-green-600' : 'bg-red-600'
                    )}
                  >
                    {isCompliantLargeAAA ? '준수' : '미준수'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ToolLayout>
  )
}
