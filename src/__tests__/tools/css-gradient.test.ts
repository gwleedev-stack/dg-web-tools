/**
 * CSS Gradient Tool Tests
 */

import { describe, it, expect } from 'vitest'
import {
  generateLinearGradient,
  generateRadialGradient,
  generateConicGradient,
  type GradientColorStop,
  type GradientDirection,
} from '@/lib/tools/css-gradient'

describe('CSS Gradient', () => {
  describe('generateLinearGradient', () => {
    const stops: GradientColorStop[] = [
      { color: '#ff0000', position: 0 },
      { color: '#00ff00', position: 50 },
      { color: '#0000ff', position: 100 },
    ]

    it('should generate linear gradient CSS', () => {
      const result = generateLinearGradient(stops, 'to right')
      expect(result).toContain('linear-gradient')
      expect(result).toContain('to right')
      expect(result).toContain('#ff0000')
      expect(result).toContain('#00ff00')
      expect(result).toContain('#0000ff')
    })

    it('should handle single color stop', () => {
      const singleStop: GradientColorStop[] = [{ color: '#ff0000', position: 0 }]
      const result = generateLinearGradient(singleStop, 'to right')
      expect(result).toContain('linear-gradient')
      expect(result).toContain('#ff0000')
    })

    it('should handle different directions', () => {
      const resultTop = generateLinearGradient(stops, 'to top')
      expect(resultTop).toContain('to top')

      const resultAngle = generateLinearGradient(stops, '45deg')
      expect(resultAngle).toContain('45deg')
    })

    it('should handle hex colors', () => {
      const result = generateLinearGradient([{ color: '#ff0000', position: 0 }], 'to right')
      expect(result).toContain('#ff0000')
    })

    it('should handle RGB colors', () => {
      const result = generateLinearGradient([{ color: 'rgb(255, 0, 0)', position: 0 }], 'to right')
      expect(result).toContain('rgb(255, 0, 0)')
    })

    it('should handle empty stops', () => {
      const result = generateLinearGradient([], 'to right')
      expect(result).toBe('')
    })

    it('should handle null stops', () => {
      const result = generateLinearGradient(null as unknown as GradientColorStop[], 'to right')
      expect(result).toBe('')
    })
  })

  describe('generateRadialGradient', () => {
    const stops: GradientColorStop[] = [
      { color: '#ffffff', position: 0 },
      { color: '#000000', position: 100 },
    ]

    it('should generate radial gradient CSS', () => {
      const result = generateRadialGradient(stops, 'circle')
      expect(result).toContain('radial-gradient')
      expect(result).toContain('circle')
      expect(result).toContain('#ffffff')
      expect(result).toContain('#000000')
    })

    it('should handle circle shape', () => {
      const result = generateRadialGradient(stops, 'circle')
      expect(result).toContain('circle')
    })

    it('should handle ellipse shape', () => {
      const result = generateRadialGradient(stops, 'ellipse')
      expect(result).toContain('ellipse')
    })

    it('should handle empty stops', () => {
      const result = generateRadialGradient([], 'circle')
      expect(result).toBe('')
    })
  })

  describe('generateConicGradient', () => {
    const stops: GradientColorStop[] = [
      { color: '#ff0000', position: 0 },
      { color: '#ffff00', position: 50 },
      { color: '#ff0000', position: 100 },
    ]

    it('should generate conic gradient CSS', () => {
      const result = generateConicGradient(stops, 0)
      expect(result).toContain('conic-gradient')
      expect(result).toContain('#ff0000')
      expect(result).toContain('#ffff00')
    })

    it('should handle different starting angles', () => {
      const result = generateConicGradient(stops, 90)
      expect(result).toContain('from 90deg')
    })

    it('should handle empty stops', () => {
      const result = generateConicGradient([], 0)
      expect(result).toBe('')
    })
  })
})
