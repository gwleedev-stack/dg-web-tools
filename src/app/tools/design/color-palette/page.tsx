'use client'

/**
 * 이미지 색상 팔레트 추출기 페이지
 *
 * @MX:NOTE - Canvas API를 사용해 이미지에서 대표 색상을 추출합니다 (브라우저 전용)
 */
import { useState, useRef, useCallback } from 'react'
import ToolLayout from '@/components/tools/ToolLayout'
import { extractColors, type ExtractedColor } from '@/lib/tools/color-palette'
import { useToolHistory } from '@/hooks/useToolHistory'

const MAX_COLORS = 16
const DEFAULT_COLORS = 8

export default function ColorPalettePage() {
  const [colors, setColors] = useState<ExtractedColor[]>([])
  const [numColors, setNumColors] = useState(DEFAULT_COLORS)
  const [isLoading, setIsLoading] = useState(false)
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [copiedHex, setCopiedHex] = useState<string | null>(null)
  const [isDragOver, setIsDragOver] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  useToolHistory('color-palette')

  const processImage = useCallback(
    (file: File) => {
      if (!file.type.startsWith('image/')) return

      setIsLoading(true)
      setColors([])

      const url = URL.createObjectURL(file)
      setImagePreview(url)

      const img = new Image()
      img.onload = () => {
        const canvas = canvasRef.current
        if (!canvas) {
          setIsLoading(false)
          return
        }

        // 캔버스에 이미지 그리기 (최대 200x200 축소)
        const maxSize = 200
        const scale = Math.min(maxSize / img.width, maxSize / img.height, 1)
        canvas.width = Math.floor(img.width * scale)
        canvas.height = Math.floor(img.height * scale)

        const ctx = canvas.getContext('2d')
        if (!ctx) {
          setIsLoading(false)
          return
        }

        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
        const extracted = extractColors(imageData, numColors)
        setColors(extracted)
        setIsLoading(false)
        URL.revokeObjectURL(url)
      }
      img.onerror = () => {
        setIsLoading(false)
        URL.revokeObjectURL(url)
      }
      img.src = url
    },
    [numColors]
  )

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) processImage(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file) processImage(file)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = () => {
    setIsDragOver(false)
  }

  const copyHex = (hex: string) => {
    navigator.clipboard.writeText(hex).then(() => {
      setCopiedHex(hex)
      setTimeout(() => setCopiedHex(null), 1500)
    })
  }

  const handleNumColorsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Math.min(MAX_COLORS, Math.max(1, parseInt(e.target.value, 10) || 1))
    setNumColors(val)
  }

  return (
    <ToolLayout
      title="이미지 색상 팔레트 추출기"
      description="이미지에서 대표 색상을 추출하여 HEX/RGB 값을 표시합니다"
      toolSlug="color-palette"
    >
      <div className="space-y-6">
        {/* 설정 영역 */}
        <div className="flex items-center gap-4">
          <label className="text-sm font-medium text-foreground">추출 색상 수:</label>
          <input
            type="number"
            min={1}
            max={MAX_COLORS}
            value={numColors}
            onChange={handleNumColorsChange}
            className="w-20 rounded border border-border bg-background px-2 py-1 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <span className="text-sm text-muted-foreground">(최대 {MAX_COLORS}개)</span>
        </div>

        {/* 업로드 영역 */}
        <div
          className={`flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-10 text-center transition-colors ${
            isDragOver
              ? 'border-primary bg-primary/5'
              : 'border-border hover:border-primary/50 hover:bg-muted/30'
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => fileInputRef.current?.click()}
        >
          <svg
            className="mb-3 h-10 w-10 text-muted-foreground"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <p className="text-sm font-medium text-foreground">
            이미지를 드래그하거나 클릭하여 업로드
          </p>
          <p className="mt-1 text-xs text-muted-foreground">JPG, PNG, GIF, WebP 지원</p>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/gif,image/webp"
            className="hidden"
            onChange={handleFileChange}
          />
        </div>

        {/* 숨겨진 캔버스 (픽셀 데이터 추출용) */}
        <canvas ref={canvasRef} className="hidden" aria-hidden="true" />

        {/* 로딩 상태 */}
        {isLoading && (
          <div className="flex items-center justify-center py-8">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            <span className="ml-3 text-sm text-muted-foreground">색상 추출 중...</span>
          </div>
        )}

        {/* 미리보기 + 결과 */}
        {!isLoading && colors.length > 0 && (
          <div className="space-y-6">
            {/* 이미지 미리보기 */}
            {imagePreview && (
              <div className="flex justify-center">
                <img
                  src={imagePreview}
                  alt="업로드된 이미지"
                  className="max-h-48 max-w-full rounded-lg object-contain shadow"
                />
              </div>
            )}

            {/* 색상 팔레트 바 */}
            <div className="flex h-12 w-full overflow-hidden rounded-lg shadow">
              {colors.map((color) => (
                <div
                  key={color.hex}
                  style={{
                    backgroundColor: color.hex,
                    width: `${color.percentage}%`,
                  }}
                  title={`${color.hex} (${color.percentage.toFixed(1)}%)`}
                />
              ))}
            </div>

            {/* 색상 스와치 목록 */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
              {colors.map((color) => (
                <button
                  key={color.hex}
                  onClick={() => copyHex(color.hex)}
                  className="group flex flex-col items-center gap-2 rounded-lg border border-border bg-card p-3 transition-all hover:border-primary/50 hover:shadow-md"
                  title={`클릭하여 ${color.hex} 복사`}
                >
                  <div
                    className="h-14 w-full rounded-md shadow-sm"
                    style={{ backgroundColor: color.hex }}
                  />
                  <div className="text-center">
                    <p className="font-mono text-sm font-semibold text-foreground">
                      {copiedHex === color.hex ? '복사됨!' : color.hex.toUpperCase()}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {color.percentage.toFixed(1)}%
                    </p>
                    <p className="text-xs text-muted-foreground">
                      rgb({color.rgb.r}, {color.rgb.g}, {color.rgb.b})
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  )
}
