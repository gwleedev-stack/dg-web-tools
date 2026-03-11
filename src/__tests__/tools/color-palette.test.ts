/**
 * Color Palette Extractor Tool Tests
 */

import { describe, it, expect } from 'vitest'
import {
  rgbToHex,
  colorDistance,
  extractColors,
  type ExtractedColor,
} from '@/lib/tools/color-palette'

describe('Color Palette Extractor', () => {
  describe('rgbToHex', () => {
    it('should convert red to #ff0000', () => {
      expect(rgbToHex(255, 0, 0)).toBe('#ff0000')
    })

    it('should convert green to #00ff00', () => {
      expect(rgbToHex(0, 255, 0)).toBe('#00ff00')
    })

    it('should convert blue to #0000ff', () => {
      expect(rgbToHex(0, 0, 255)).toBe('#0000ff')
    })

    it('should convert black to #000000', () => {
      expect(rgbToHex(0, 0, 0)).toBe('#000000')
    })

    it('should convert white to #ffffff', () => {
      expect(rgbToHex(255, 255, 255)).toBe('#ffffff')
    })

    it('should pad single digit hex values with leading zero', () => {
      expect(rgbToHex(1, 15, 16)).toBe('#010f10')
    })
  })

  describe('colorDistance', () => {
    it('should return 0 for identical colors', () => {
      const color = { r: 100, g: 150, b: 200 }
      expect(colorDistance(color, color)).toBe(0)
    })

    it('should return positive value for different colors', () => {
      const c1 = { r: 0, g: 0, b: 0 }
      const c2 = { r: 255, g: 255, b: 255 }
      expect(colorDistance(c1, c2)).toBeGreaterThan(0)
    })

    it('should be symmetric', () => {
      const c1 = { r: 100, g: 50, b: 200 }
      const c2 = { r: 30, g: 180, b: 90 }
      expect(colorDistance(c1, c2)).toBe(colorDistance(c2, c1))
    })

    it('should return larger distance for more different colors', () => {
      const base = { r: 128, g: 128, b: 128 }
      const close = { r: 130, g: 128, b: 128 }
      const far = { r: 0, g: 0, b: 0 }
      expect(colorDistance(base, close)).toBeLessThan(colorDistance(base, far))
    })
  })

  describe('extractColors', () => {
    it('should return an array of ExtractedColor', () => {
      // 2x2 red image: all pixels are red (255, 0, 0, 255)
      const data = new Uint8ClampedArray([
        255, 0, 0, 255,
        255, 0, 0, 255,
        255, 0, 0, 255,
        255, 0, 0, 255,
      ])
      const imageData = { data, width: 2, height: 2 } as ImageData
      const result = extractColors(imageData, 8)
      expect(Array.isArray(result)).toBe(true)
    })

    it('should return at most maxColors colors', () => {
      // 4x4 image with various colors
      const pixels: number[] = []
      for (let i = 0; i < 16; i++) {
        pixels.push(i * 16, i * 8, 255 - i * 16, 255)
      }
      const data = new Uint8ClampedArray(pixels)
      const imageData = { data, width: 4, height: 4 } as ImageData
      const result = extractColors(imageData, 3)
      expect(result.length).toBeLessThanOrEqual(3)
    })

    it('should return dominant color as first result for uniform image', () => {
      // 2x2 red image
      const data = new Uint8ClampedArray([
        255, 0, 0, 255,
        255, 0, 0, 255,
        255, 0, 0, 255,
        255, 0, 0, 255,
      ])
      const imageData = { data, width: 2, height: 2 } as ImageData
      const result = extractColors(imageData, 8)
      expect(result.length).toBeGreaterThan(0)
      expect(result[0].hex).toMatch(/^#[0-9a-f]{6}$/)
    })

    it('should include valid hex codes in results', () => {
      const data = new Uint8ClampedArray([
        255, 0, 0, 255,
        0, 255, 0, 255,
        0, 0, 255, 255,
        255, 255, 0, 255,
      ])
      const imageData = { data, width: 2, height: 2 } as ImageData
      const result = extractColors(imageData, 8)
      for (const color of result) {
        expect(color.hex).toMatch(/^#[0-9a-f]{6}$/)
      }
    })

    it('should include rgb values in results', () => {
      const data = new Uint8ClampedArray([
        255, 0, 0, 255,
        255, 0, 0, 255,
        255, 0, 0, 255,
        255, 0, 0, 255,
      ])
      const imageData = { data, width: 2, height: 2 } as ImageData
      const result = extractColors(imageData, 8)
      expect(result.length).toBeGreaterThan(0)
      expect(result[0].rgb).toHaveProperty('r')
      expect(result[0].rgb).toHaveProperty('g')
      expect(result[0].rgb).toHaveProperty('b')
    })

    it('should include percentage in results that sum to approximately 100', () => {
      const data = new Uint8ClampedArray([
        255, 0, 0, 255,
        0, 255, 0, 255,
        255, 0, 0, 255,
        0, 255, 0, 255,
      ])
      const imageData = { data, width: 2, height: 2 } as ImageData
      const result = extractColors(imageData, 8)
      const totalPercentage = result.reduce((sum, c) => sum + c.percentage, 0)
      expect(totalPercentage).toBeGreaterThan(95)
      expect(totalPercentage).toBeLessThanOrEqual(101)
    })

    it('should sort colors by percentage descending', () => {
      // 3 red pixels and 1 blue pixel -> red should be dominant
      const data = new Uint8ClampedArray([
        255, 0, 0, 255,
        255, 0, 0, 255,
        255, 0, 0, 255,
        0, 0, 255, 255,
      ])
      const imageData = { data, width: 2, height: 2 } as ImageData
      const result = extractColors(imageData, 8)
      for (let i = 1; i < result.length; i++) {
        expect(result[i - 1].percentage).toBeGreaterThanOrEqual(result[i].percentage)
      }
    })

    it('should ignore fully transparent pixels', () => {
      // 2 red pixels (opaque) and 2 transparent pixels
      const data = new Uint8ClampedArray([
        255, 0, 0, 255,
        255, 0, 0, 255,
        0, 255, 0, 0,   // transparent green - should be ignored
        0, 255, 0, 0,   // transparent green - should be ignored
      ])
      const imageData = { data, width: 2, height: 2 } as ImageData
      const result = extractColors(imageData, 8)
      // All extracted colors should be red-ish (from non-transparent pixels)
      expect(result.length).toBeGreaterThan(0)
      // The dominant color should have high red component
      expect(result[0].rgb.r).toBeGreaterThan(200)
    })

    it('should handle empty or all-transparent image', () => {
      const data = new Uint8ClampedArray([
        0, 0, 0, 0,
        0, 0, 0, 0,
      ])
      const imageData = { data, width: 1, height: 2 } as ImageData
      const result = extractColors(imageData, 8)
      expect(Array.isArray(result)).toBe(true)
    })
  })
})
