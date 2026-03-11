/**
 * CSS Gradient Tool
 *
 * Generates CSS gradients with various options
 */

export interface GradientColorStop {
  color: string
  position: number
}

export type GradientDirection = string

/**
 * Generates linear gradient CSS
 *
 * @param stops - Color stops array
 * @param direction - Gradient direction (e.g., 'to right', '45deg')
 * @returns CSS linear-gradient string
 *
 * @MX:NOTE - Supports hex, rgb, rgba colors
 */
export function generateLinearGradient(
  stops: GradientColorStop[] | null | undefined,
  direction: GradientDirection = 'to right'
): string {
  if (!stops || stops.length === 0) return ''

  const stopsStr = stops
    .map(stop => `${stop.color} ${stop.position}%`)
    .join(', ')

  return `linear-gradient(${direction}, ${stopsStr})`
}

/**
 * Generates radial gradient CSS
 *
 * @param stops - Color stops array
 * @param shape - Gradient shape ('circle' or 'ellipse')
 * @returns CSS radial-gradient string
 *
 * @MX:NOTE - Defaults to circle at center
 */
export function generateRadialGradient(
  stops: GradientColorStop[] | null | undefined,
  shape: 'circle' | 'ellipse' = 'circle'
): string {
  if (!stops || stops.length === 0) return ''

  const stopsStr = stops
    .map(stop => `${stop.color} ${stop.position}%`)
    .join(', ')

  return `radial-gradient(${shape} at center, ${stopsStr})`
}

/**
 * Generates conic gradient CSS
 *
 * @param stops - Color stops array
 * @param fromAngle - Starting angle in degrees
 * @returns CSS conic-gradient string
 *
 * @MX:NOTE - Rotating gradient from specified angle
 */
export function generateConicGradient(
  stops: GradientColorStop[] | null | undefined,
  fromAngle: number = 0
): string {
  if (!stops || stops.length === 0) return ''

  const stopsStr = stops
    .map(stop => `${stop.color} ${stop.position}%`)
    .join(', ')

  return `conic-gradient(from ${fromAngle}deg, ${stopsStr})`
}
