/**
 * RED Phase: Tests for utility functions
 * Validates cn() classname utility and other helpers
 */
import { describe, it, expect } from 'vitest'

import { cn } from '@/lib/utils'

describe('cn() utility function', () => {
  it('should be a function', () => {
    expect(typeof cn).toBe('function')
  })

  it('should merge class names', () => {
    const result = cn('foo', 'bar')
    expect(result).toContain('foo')
    expect(result).toContain('bar')
  })

  it('should handle conditional classes', () => {
    const result = cn('base', { 'active': true, 'inactive': false })
    expect(result).toContain('base')
    expect(result).toContain('active')
    expect(result).not.toContain('inactive')
  })

  it('should handle undefined values', () => {
    const result = cn('foo', undefined, 'bar')
    expect(result).toContain('foo')
    expect(result).toContain('bar')
  })

  it('should merge tailwind classes correctly (last one wins)', () => {
    // tailwind-merge should resolve conflicting classes
    const result = cn('text-sm', 'text-lg')
    expect(result).toBe('text-lg')
  })

  it('should return empty string for no arguments', () => {
    const result = cn()
    expect(typeof result).toBe('string')
  })
})
