/**
 * Contrast Checker Tool
 *
 * Calculates color contrast ratios and WCAG compliance
 */

export interface RGB {
  r: number
  g: number
  b: number
}

export type WCAGLevel = 'AAA' | 'AA' | 'FAIL'
export type TextSize = 'normal' | 'large'

/**
 * Converts hex color to RGB
 *
 * @param hex - Hex color string (3 or 6 digits)
 * @returns RGB object
 *
 * @MX:NOTE - Handles #fff and #ffffff formats
 */
export function hexToRgb(hex: string | null | undefined): RGB {
  if (!hex) return { r: 0, g: 0, b: 0 }

  // Remove hash if present
  hex = hex.replace('#', '')

  // Handle 3-digit hex
  if (hex.length === 3) {
    hex = hex.split('').map(c => c + c).join('')
  }

  // Parse hex to decimal
  const r = parseInt(hex.substring(0, 2), 16)
  const g = parseInt(hex.substring(2, 4), 16)
  const b = parseInt(hex.substring(4, 6), 16)

  return { r, g, b }
}

/**
 * Calculates relative luminance
 *
 * @param rgb - RGB color
 * @returns Relative luminance value
 *
 * @MX:NOTE - WCAG 2.0 formula for luminance calculation
 */
function calculateLuminance(rgb: RGB): number {
  const { r, g, b } = rgb

  // Normalize RGB values
  const rsRGB = r / 255
  const gsRGB = g / 255
  const bsRGB = b / 255

  // Apply gamma correction
  const rLinear = rsRGB <= 0.03928 ? rsRGB / 12.92 : Math.pow((rsRGB + 0.055) / 1.055, 2.4)
  const gLinear = gsRGB <= 0.03928 ? gsRGB / 12.92 : Math.pow((gsRGB + 0.055) / 1.055, 2.4)
  const bLinear = bsRGB <= 0.03928 ? bsRGB / 12.92 : Math.pow((bsRGB + 0.055) / 1.055, 2.4)

  // Calculate luminance
  return 0.2126 * rLinear + 0.7152 * gLinear + 0.0722 * bLinear
}

/**
 * Calculates contrast ratio between two colors
 *
 * @param foreground - Foreground color (hex or rgb)
 * @param background - Background color (hex or rgb)
 * @returns Contrast ratio (1-21)
 *
 * @MX:NOTE - WCAG 2.0 contrast ratio formula
 */
export function calculateContrastRatio(
  foreground: string | null | undefined,
  background: string | null | undefined
): number {
  // Parse colors to RGB
  let fgRgb: RGB
  let bgRgb: RGB

  // Check if color is hex or rgb
  if (foreground && foreground.startsWith('rgb')) {
    const match = foreground.match(/\d+/g)
    fgRgb = {
      r: match ? parseInt(match[0], 10) : 0,
      g: match ? parseInt(match[1], 10) : 0,
      b: match ? parseInt(match[2], 10) : 0,
    }
  } else {
    fgRgb = hexToRgb(foreground)
  }

  if (background && background.startsWith('rgb')) {
    const match = background.match(/\d+/g)
    bgRgb = {
      r: match ? parseInt(match[0], 10) : 0,
      g: match ? parseInt(match[1], 10) : 0,
      b: match ? parseInt(match[2], 10) : 0,
    }
  } else {
    bgRgb = hexToRgb(background)
  }

  // Calculate luminance
  const fgLuminance = calculateLuminance(fgRgb)
  const bgLuminance = calculateLuminance(bgRgb)

  // Calculate contrast ratio
  const lighter = Math.max(fgLuminance, bgLuminance)
  const darker = Math.min(fgLuminance, bgLuminance)

  return (lighter + 0.05) / (darker + 0.05)
}

/**
 * Gets WCAG compliance level
 *
 * @param ratio - Contrast ratio
 * @param textSize - Text size ('normal' or 'large')
 * @param targetLevel - Target WCAG level ('AA' or 'AAA')
 * @returns WCAG level achieved
 *
 * @MX:NOTE - WCAG 2.0 requirements
 */
export function getWCAGLevel(
  ratio: number,
  textSize: TextSize = 'normal',
  targetLevel: 'AA' | 'AAA' = 'AA'
): WCAGLevel {
  if (textSize === 'normal') {
    // Normal text: AA = 4.5:1, AAA = 7:1
    if (ratio >= 7) return 'AAA'
    if (ratio >= 4.5) return targetLevel
    return 'FAIL'
  } else {
    // Large text: AA = 3:1, AAA = 4.5:1
    if (ratio >= 4.5) return 'AAA'
    if (ratio >= 3) return targetLevel
    return 'FAIL'
  }
}

/**
 * Checks if colors are WCAG compliant
 *
 * @param ratio - Contrast ratio
 * @param textSize - Text size ('normal' or 'large')
 * @param level - Required WCAG level ('AA' or 'AAA')
 * @returns Whether colors are compliant
 */
export function isWCAGCompliant(
  ratio: number,
  textSize: TextSize = 'normal',
  level: 'AA' | 'AAA' = 'AA'
): boolean {
  const achieved = getWCAGLevel(ratio, textSize, level)
  return achieved !== 'FAIL'
}
