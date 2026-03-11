/**
 * Color Palette Extractor - 이미지에서 대표 색상을 추출합니다
 */

export interface ExtractedColor {
  hex: string
  rgb: { r: number; g: number; b: number }
  percentage: number
}

/**
 * RGB 값을 HEX 문자열로 변환합니다
 * @MX:ANCHOR: rgbToHex - 여러 곳에서 사용되는 핵심 변환 함수
 * @MX:REASON: color-palette UI, extractColors 내부에서 참조
 */
export function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (n: number) => n.toString(16).padStart(2, '0')
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}

/**
 * 두 RGB 색상 사이의 유클리드 거리를 계산합니다
 */
export function colorDistance(
  c1: { r: number; g: number; b: number },
  c2: { r: number; g: number; b: number }
): number {
  const dr = c1.r - c2.r
  const dg = c1.g - c2.g
  const db = c1.b - c2.b
  return Math.sqrt(dr * dr + dg * dg + db * db)
}

/**
 * ImageData에서 대표 색상을 추출합니다
 * 픽셀 샘플링 방식: 픽셀을 N 간격으로 샘플링하고,
 * RGB 값을 가까운 배수로 양자화하여 색상 빈도를 계산합니다
 * @MX:ANCHOR: extractColors - 핵심 추출 알고리즘
 * @MX:REASON: color-palette UI 페이지에서 직접 호출되는 공개 API
 */
export function extractColors(
  imageData: ImageData,
  maxColors: number = 8
): ExtractedColor[] {
  const { data, width, height } = imageData
  const totalPixels = width * height

  // 이미지 크기에 따라 샘플링 간격 조정 (큰 이미지 효율 처리)
  const sampleStep = Math.max(1, Math.floor(totalPixels / 10000))

  // 양자화 단위 (16의 배수로 색상 공간 축소)
  const quantize = 16

  const colorMap = new Map<string, { r: number; g: number; b: number; count: number }>()
  let sampledCount = 0

  for (let i = 0; i < data.length; i += 4 * sampleStep) {
    const r = data[i]
    const g = data[i + 1]
    const b = data[i + 2]
    const a = data[i + 3]

    // 투명 픽셀 무시
    if (a < 128) continue

    // 양자화: 가장 가까운 quantize 배수로 반올림 후 0-255 범위로 클램핑
    const clamp = (n: number) => Math.min(255, Math.round(n / quantize) * quantize)
    const cr = clamp(r)
    const cg = clamp(g)
    const cb = clamp(b)

    const key = `${cr},${cg},${cb}`

    const existing = colorMap.get(key)
    if (existing) {
      existing.count++
    } else {
      colorMap.set(key, { r: cr, g: cg, b: cb, count: 1 })
    }
    sampledCount++
  }

  if (sampledCount === 0) {
    return []
  }

  // 빈도 내림차순 정렬
  const sorted = Array.from(colorMap.values()).sort((a, b) => b.count - a.count)

  // 상위 maxColors개 색상 선택
  const topColors = sorted.slice(0, maxColors)

  return topColors.map((entry) => ({
    hex: rgbToHex(entry.r, entry.g, entry.b),
    rgb: { r: entry.r, g: entry.g, b: entry.b },
    percentage: (entry.count / sampledCount) * 100,
  }))
}
