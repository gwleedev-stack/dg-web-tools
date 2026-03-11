/**
 * RED Phase: Tests for TOOLS_REGISTRY
 * These tests define the expected structure before implementation
 */
import { describe, it, expect } from 'vitest'

// 아직 구현하지 않은 모듈을 import (RED 단계에서 실패해야 함)
import { TOOLS_REGISTRY, type Tool } from '@/lib/tools'

describe('TOOLS_REGISTRY', () => {
  it('should export TOOLS_REGISTRY as an array', () => {
    expect(Array.isArray(TOOLS_REGISTRY)).toBe(true)
  })

  it('should have exactly 31 tools', () => {
    expect(TOOLS_REGISTRY).toHaveLength(31) // 7 existing + 24 new
  })

  it('should have required fields for each tool', () => {
    const requiredFields: (keyof Tool)[] = ['slug', 'name', 'description', 'category', 'icon']

    TOOLS_REGISTRY.forEach((tool) => {
      requiredFields.forEach((field) => {
        expect(tool).toHaveProperty(field)
        expect(typeof tool[field]).toBe('string')
        expect(tool[field]).not.toBe('')
      })
    })
  })

  it('should include formatter tool', () => {
    const formatter = TOOLS_REGISTRY.find(t => t.slug === 'formatter')
    expect(formatter).toBeDefined()
    expect(formatter?.category).toBe('developer')
  })

  it('should include diff tool', () => {
    const diff = TOOLS_REGISTRY.find(t => t.slug === 'diff')
    expect(diff).toBeDefined()
    expect(diff?.category).toBe('developer')
  })

  it('should include hash tool', () => {
    const hash = TOOLS_REGISTRY.find(t => t.slug === 'hash')
    expect(hash).toBeDefined()
    expect(hash?.category).toBe('developer')
  })

  it('should include json tool', () => {
    const json = TOOLS_REGISTRY.find(t => t.slug === 'json')
    expect(json).toBeDefined()
    expect(json?.category).toBe('developer')
  })

  it('should include encoder tool', () => {
    const encoder = TOOLS_REGISTRY.find(t => t.slug === 'encoder')
    expect(encoder).toBeDefined()
    expect(encoder?.category).toBe('developer')
  })

  it('should include regex tool', () => {
    const regex = TOOLS_REGISTRY.find(t => t.slug === 'regex')
    expect(regex).toBeDefined()
    expect(regex?.category).toBe('developer')
  })

  it('should include jwt tool', () => {
    const jwt = TOOLS_REGISTRY.find(t => t.slug === 'jwt')
    expect(jwt).toBeDefined()
    expect(jwt?.category).toBe('developer')
  })

  it('should have unique slugs for all tools', () => {
    const slugs = TOOLS_REGISTRY.map(t => t.slug)
    const uniqueSlugs = new Set(slugs)
    expect(uniqueSlugs.size).toBe(TOOLS_REGISTRY.length)
  })

  it('should have 15 tools in developer category', () => {
    const devTools = TOOLS_REGISTRY.filter(t => t.category === 'developer')
    expect(devTools).toHaveLength(15) // 7 existing + 8 new
  })
})
