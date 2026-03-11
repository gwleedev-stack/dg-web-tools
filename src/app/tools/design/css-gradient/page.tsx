'use client'

/**
 * CSS Gradient Generator Tool Page
 *
 * @MX:NOTE - CSS 그라디언트 생성기, 미리보기 및 코드 복사
 */
import { useState, useCallback } from 'react'
import { toast } from 'sonner'
import ToolLayout from '@/components/tools/ToolLayout'
import {
  generateLinearGradient,
  generateRadialGradient,
  generateConicGradient,
  type GradientColorStop,
} from '@/lib/tools/css-gradient'
import { copyToClipboard } from '@/lib/utils/clipboard'
import { useToolHistory } from '@/hooks/useToolHistory'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

export default function CssGradientPage() {
  const [gradientType, setGradientType] = useState<'linear' | 'radial' | 'conic'>('linear')
  const [direction, setDirection] = useState('to right')
  const [stops, setStops] = useState<GradientColorStop[]>([
    { color: '#ff0000', position: 0 },
    { color: '#0000ff', position: 100 },
  ])

  // 사용 기록 저장 훅
  useToolHistory('css-gradient')

  // 그라디언트 CSS 생성
  const gradientCss = (() => {
    switch (gradientType) {
      case 'linear':
        return generateLinearGradient(stops, direction)
      case 'radial':
        return generateRadialGradient(stops, 'circle')
      case 'conic':
        return generateConicGradient(stops, 0)
      default:
        return ''
    }
  })()

  // 복사 핸들러
  const handleCopy = async () => {
    if (!gradientCss) return
    try {
      await copyToClipboard(`background: ${gradientCss};`)
      toast.success('CSS 코드가 복사되었습니다')
    } catch {
      toast.error('복사에 실패했습니다')
    }
  }

  // 컬러 스톱 업데이트
  const updateStop = (index: number, field: 'color' | 'position', value: string | number) => {
    const newStops = [...stops]
    newStops[index] = { ...newStops[index], [field]: value }
    setStops(newStops)
  }

  // 컬러 스톱 추가
  const addStop = () => {
    const newStop: GradientColorStop = {
      color: '#00ff00',
      position: 50,
    }
    setStops([...stops, newStop])
  }

  // 컬러 스톱 제거
  const removeStop = (index: number) => {
    if (stops.length <= 2) return
    setStops(stops.filter((_, i) => i !== index))
  }

  return (
    <ToolLayout
      title="CSS 그라디언트 생성기"
      description="CSS 그라디언트를 생성하고 코드를 복사합니다"
      toolSlug="css-gradient"
    >
      <div className="space-y-6">
        {/* 그라디언트 타입 선택 */}
        <div className="flex gap-2">
          <Button
            variant={gradientType === 'linear' ? 'default' : 'outline'}
            onClick={() => setGradientType('linear')}
            size="sm"
          >
            Linear
          </Button>
          <Button
            variant={gradientType === 'radial' ? 'default' : 'outline'}
            onClick={() => setGradientType('radial')}
            size="sm"
          >
            Radial
          </Button>
          <Button
            variant={gradientType === 'conic' ? 'default' : 'outline'}
            onClick={() => setGradientType('conic')}
            size="sm"
          >
            Conic
          </Button>
        </div>

        {/* 방향 설정 (linear만) */}
        {gradientType === 'linear' && (
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
              방향
            </label>
            <Input
              type="text"
              value={direction}
              onChange={(e) => setDirection(e.target.value)}
              placeholder="to right, 45deg, etc."
            />
          </div>
        )}

        {/* 컬러 스톱 */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              컬러 스톱
            </label>
            <Button onClick={addStop} size="xs" variant="outline">
              + 추가
            </Button>
          </div>
          {stops.map((stop, index) => (
            <div key={index} className="flex gap-2">
              <Input
                type="color"
                value={stop.color}
                onChange={(e) => updateStop(index, 'color', e.target.value)}
                className="w-12"
              />
              <Input
                type="text"
                value={stop.color}
                onChange={(e) => updateStop(index, 'color', e.target.value)}
                placeholder="#ff0000"
                className="flex-1"
              />
              <Input
                type="number"
                value={stop.position}
                onChange={(e) => updateStop(index, 'position', parseInt(e.target.value) || 0)}
                min="0"
                max="100"
                className="w-20"
              />
              <span className="flex items-center text-gray-500">%</span>
              {stops.length > 2 && (
                <Button
                  onClick={() => removeStop(index)}
                  size="xs"
                  variant="destructive"
                >
                  제거
                </Button>
              )}
            </div>
          ))}
        </div>

        {/* 미리보기 */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            미리보기
          </label>
          <div
            className="h-48 w-full rounded-lg border border-gray-200 dark:border-gray-700"
            style={{ background: gradientCss || '#ffffff' }}
          />
        </div>

        {/* CSS 코드 */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              CSS 코드
            </label>
            <Button onClick={handleCopy} size="sm" variant="outline">
              복사
            </Button>
          </div>
          <Textarea
            value={`background: ${gradientCss};`}
            readOnly
            rows={3}
            className="font-mono"
          />
        </div>
      </div>
    </ToolLayout>
  )
}
