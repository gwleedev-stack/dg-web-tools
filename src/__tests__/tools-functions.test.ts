/**
 * Tests for tool utility functions
 * Covers getToolBySlug and getToolsByCategory
 */
import { describe, it, expect } from 'vitest'
import { getToolBySlug, getToolsByCategory, TOOLS_REGISTRY } from '@/lib/tools'

describe('getToolBySlug()', () => {
  it('should return tool for valid slug', () => {
    const tool = getToolBySlug('formatter')
    expect(tool).toBeDefined()
    expect(tool?.slug).toBe('formatter')
    expect(tool?.name).toBe('코드 포매터')
  })

  it('should return tool for jwt slug', () => {
    const tool = getToolBySlug('jwt')
    expect(tool).toBeDefined()
    expect(tool?.slug).toBe('jwt')
  })

  it('should return undefined for invalid slug', () => {
    const tool = getToolBySlug('non-existent-tool')
    expect(tool).toBeUndefined()
  })

  it('should return undefined for empty string', () => {
    const tool = getToolBySlug('')
    expect(tool).toBeUndefined()
  })

  it('should find all tools by slug', () => {
    const slugs = ['formatter', 'diff', 'hash', 'json', 'encoder', 'regex', 'jwt']
    slugs.forEach((slug) => {
      const tool = getToolBySlug(slug)
      expect(tool).toBeDefined()
      expect(tool?.slug).toBe(slug)
    })
  })
})

describe('getToolsByCategory()', () => {
  it('should return all developer tools', () => {
    const tools = getToolsByCategory('developer')
    expect(Array.isArray(tools)).toBe(true)
    expect(tools.length).toBe(15) // 7 existing + 8 new developer tools
  })

  it('should return only tools in specified category', () => {
    const tools = getToolsByCategory('developer')
    tools.forEach((tool) => {
      expect(tool.category).toBe('developer')
    })
  })

  it('should return empty array for unknown category', () => {
    // @ts-expect-error - testing invalid category
    const tools = getToolsByCategory('unknown')
    expect(tools).toEqual([])
  })

  it('should return empty array for unknown category', () => {
    // @ts-expect-error - testing invalid category
    const tools = getToolsByCategory('unknown')
    expect(tools).toEqual([])
  })
})
