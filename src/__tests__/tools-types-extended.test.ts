/**
 * RED Phase: Tests for Extended ToolCategory type
 * Validates SPEC-TOOLS-002 requirements
 */
import { describe, it, expect } from 'vitest'
import { type ToolCategory } from '@/types/tools'
import { TOOLS_REGISTRY } from '@/lib/tools'

describe('ToolCategory type - SPEC-TOOLS-002', () => {
  it('should allow all 7 categories including text, number, web', () => {
    const validCategories: ToolCategory[] = [
      'developer',
      'utility',
      'design',
      'converter',
      'text',
      'number',
      'web',
    ]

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

describe('TOOLS_REGISTRY - SPEC-TOOLS-002 new tools', () => {
  it('should have exactly 31 tools total (7 existing + 24 new)', () => {
    expect(TOOLS_REGISTRY).toHaveLength(31)
  })

  it('should have all tools with valid categories (including new ones)', () => {
    const validCategories = ['developer', 'utility', 'design', 'converter', 'text', 'number', 'web']

    TOOLS_REGISTRY.forEach((tool) => {
      expect(validCategories).toContain(tool.category)
    })
  })

  // Text Category Tools (7)
  it('should include uuid-generator in text category', () => {
    const tool = TOOLS_REGISTRY.find((t) => t.slug === 'uuid-generator')
    expect(tool).toBeDefined()
    expect(tool?.category).toBe('text')
  })

  it('should include password-generator in text category', () => {
    const tool = TOOLS_REGISTRY.find((t) => t.slug === 'password-generator')
    expect(tool).toBeDefined()
    expect(tool?.category).toBe('text')
  })

  it('should include case-converter in text category', () => {
    const tool = TOOLS_REGISTRY.find((t) => t.slug === 'case-converter')
    expect(tool).toBeDefined()
    expect(tool?.category).toBe('text')
  })

  it('should include slug-generator in text category', () => {
    const tool = TOOLS_REGISTRY.find((t) => t.slug === 'slug-generator')
    expect(tool).toBeDefined()
    expect(tool?.category).toBe('text')
  })

  it('should include markdown-editor in text category', () => {
    const tool = TOOLS_REGISTRY.find((t) => t.slug === 'markdown-editor')
    expect(tool).toBeDefined()
    expect(tool?.category).toBe('text')
  })

  it('should include string-escape in text category', () => {
    const tool = TOOLS_REGISTRY.find((t) => t.slug === 'string-escape')
    expect(tool).toBeDefined()
    expect(tool?.category).toBe('text')
  })

  it('should include random-string in text category', () => {
    const tool = TOOLS_REGISTRY.find((t) => t.slug === 'random-string')
    expect(tool).toBeDefined()
    expect(tool?.category).toBe('text')
  })

  // Number Category Tools (3)
  it('should include base-converter in number category', () => {
    const tool = TOOLS_REGISTRY.find((t) => t.slug === 'base-converter')
    expect(tool).toBeDefined()
    expect(tool?.category).toBe('number')
  })

  it('should include unix-timestamp in number category', () => {
    const tool = TOOLS_REGISTRY.find((t) => t.slug === 'unix-timestamp')
    expect(tool).toBeDefined()
    expect(tool?.category).toBe('number')
  })

  it('should include byte-calculator in number category', () => {
    const tool = TOOLS_REGISTRY.find((t) => t.slug === 'byte-calculator')
    expect(tool).toBeDefined()
    expect(tool?.category).toBe('number')
  })

  // Developer Category Extensions (8)
  it('should include sql-formatter in developer category', () => {
    const tool = TOOLS_REGISTRY.find((t) => t.slug === 'sql-formatter')
    expect(tool).toBeDefined()
    expect(tool?.category).toBe('developer')
  })

  it('should include yaml-json-converter in developer category', () => {
    const tool = TOOLS_REGISTRY.find((t) => t.slug === 'yaml-json-converter')
    expect(tool).toBeDefined()
    expect(tool?.category).toBe('developer')
  })

  it('should include xml-formatter in developer category', () => {
    const tool = TOOLS_REGISTRY.find((t) => t.slug === 'xml-formatter')
    expect(tool).toBeDefined()
    expect(tool?.category).toBe('developer')
  })

  it('should include csv-viewer in developer category', () => {
    const tool = TOOLS_REGISTRY.find((t) => t.slug === 'csv-viewer')
    expect(tool).toBeDefined()
    expect(tool?.category).toBe('developer')
  })

  it('should include cron-parser in developer category', () => {
    const tool = TOOLS_REGISTRY.find((t) => t.slug === 'cron-parser')
    expect(tool).toBeDefined()
    expect(tool?.category).toBe('developer')
  })

  it('should include css-gradient in developer category', () => {
    const tool = TOOLS_REGISTRY.find((t) => t.slug === 'css-gradient')
    expect(tool).toBeDefined()
    expect(tool?.category).toBe('developer')
  })

  it('should include contrast-checker in developer category', () => {
    const tool = TOOLS_REGISTRY.find((t) => t.slug === 'contrast-checker')
    expect(tool).toBeDefined()
    expect(tool?.category).toBe('developer')
  })

  it('should include code-minifier in developer category', () => {
    const tool = TOOLS_REGISTRY.find((t) => t.slug === 'code-minifier')
    expect(tool).toBeDefined()
    expect(tool?.category).toBe('developer')
  })

  // Web Category Tools (4)
  it('should include http-status-codes in web category', () => {
    const tool = TOOLS_REGISTRY.find((t) => t.slug === 'http-status-codes')
    expect(tool).toBeDefined()
    expect(tool?.category).toBe('web')
  })

  it('should include mime-types in web category', () => {
    const tool = TOOLS_REGISTRY.find((t) => t.slug === 'mime-types')
    expect(tool).toBeDefined()
    expect(tool?.category).toBe('web')
  })

  it('should include meta-tag-generator in web category', () => {
    const tool = TOOLS_REGISTRY.find((t) => t.slug === 'meta-tag-generator')
    expect(tool).toBeDefined()
    expect(tool?.category).toBe('web')
  })

  it('should include url-parser in web category', () => {
    const tool = TOOLS_REGISTRY.find((t) => t.slug === 'url-parser')
    expect(tool).toBeDefined()
    expect(tool?.category).toBe('web')
  })

  // Design Category Extension (1)
  it('should include color-palette in design category', () => {
    const tool = TOOLS_REGISTRY.find((t) => t.slug === 'color-palette')
    expect(tool).toBeDefined()
    expect(tool?.category).toBe('design')
  })

  // Utility Category Extension (1)
  it('should include lotto-generator in utility category', () => {
    const tool = TOOLS_REGISTRY.find((t) => t.slug === 'lotto-generator')
    expect(tool).toBeDefined()
    expect(tool?.category).toBe('utility')
  })

  it('should have unique slugs for all 31 tools', () => {
    const slugs = TOOLS_REGISTRY.map((t) => t.slug)
    const uniqueSlugs = new Set(slugs)
    expect(uniqueSlugs.size).toBe(TOOLS_REGISTRY.length)
  })

  it('should have tools in all new categories', () => {
    const categories = new Set(TOOLS_REGISTRY.map((t) => t.category))
    expect(categories.has('text')).toBe(true)
    expect(categories.has('number')).toBe(true)
    expect(categories.has('web')).toBe(true)
  })
})
