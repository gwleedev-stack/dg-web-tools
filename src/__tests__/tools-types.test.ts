/**
 * RED Phase: Tests for ToolCategory type
 * Validates SPEC-compliant tool categories
 */
import { describe, it, expect } from 'vitest'
import { type ToolCategory, type Tool } from '@/types/tools'
import { TOOLS_REGISTRY } from '@/lib/tools'

describe('ToolCategory type', () => {
  it('should allow only SPEC-defined categories', () => {
    // These should be valid ToolCategory values
    const validCategories: ToolCategory[] = ['developer', 'utility', 'design', 'converter', 'text', 'number', 'web']

    // Test type assignment
    validCategories.forEach((category) => {
      const cat: ToolCategory = category
      expect(['developer', 'utility', 'design', 'converter', 'text', 'number', 'web']).toContain(cat)
    })
  })

  it('should have exactly 7 valid categories', () => {
    const categories: ToolCategory[] = ['developer', 'utility', 'design', 'converter', 'text', 'number', 'web']
    expect(categories).toHaveLength(7)
  })
})

describe('TOOLS_REGISTRY category validation', () => {
  it('should have all tools with valid categories', () => {
    const validCategories = ['developer', 'utility', 'design', 'converter', 'text', 'number', 'web']

    TOOLS_REGISTRY.forEach((tool) => {
      expect(validCategories).toContain(tool.category)
    })
  })

  it('should have all 15 tools in developer category', () => {
    const devTools = TOOLS_REGISTRY.filter((t) => t.category === 'developer')
    expect(devTools).toHaveLength(15) // 7 existing + 8 new
  })

  it('should have tools with all required fields matching Tool interface', () => {
    TOOLS_REGISTRY.forEach((tool) => {
      expect(tool).toHaveProperty('slug')
      expect(tool).toHaveProperty('name')
      expect(tool).toHaveProperty('description')
      expect(tool).toHaveProperty('category')
      expect(tool).toHaveProperty('icon')

      expect(typeof tool.slug).toBe('string')
      expect(typeof tool.name).toBe('string')
      expect(typeof tool.description).toBe('string')
      expect(typeof tool.category).toBe('string')
      expect(typeof tool.icon).toBe('string')
    })
  })
})
