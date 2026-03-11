/**
 * Markdown Editor Tool Tests
 */

import { describe, it, expect } from 'vitest'
import { renderMarkdown } from '@/lib/tools/markdown-editor'

describe('Markdown Editor', () => {
  describe('renderMarkdown', () => {
    it('should render plain text', () => {
      expect(renderMarkdown('Hello World')).toContain('Hello World')
    })

    it('should render headings', () => {
      const result = renderMarkdown('# Heading 1')
      expect(result).toContain('<h1>')
      expect(result).toContain('Heading 1')
    })

    it('should render bold text', () => {
      const result = renderMarkdown('**bold**')
      expect(result).toContain('<strong>')
      expect(result).toContain('bold')
    })

    it('should render italic text', () => {
      const result = renderMarkdown('*italic*')
      expect(result).toContain('<em>')
      expect(result).toContain('italic')
    })

    it('should render links', () => {
      const result = renderMarkdown('[link](https://example.com)')
      expect(result).toContain('<a')
      expect(result).toContain('href="https://example.com"')
      expect(result).toContain('link')
    })

    it('should render unordered lists', () => {
      const result = renderMarkdown('- Item 1\n- Item 2')
      expect(result).toContain('<ul>')
      expect(result).toContain('<li>')
      expect(result).toContain('Item 1')
      expect(result).toContain('Item 2')
    })

    it('should render ordered lists', () => {
      const result = renderMarkdown('1. Item 1\n2. Item 2')
      expect(result).toContain('<ol>')
      expect(result).toContain('<li>')
      expect(result).toContain('Item 1')
      expect(result).toContain('Item 2')
    })

    it('should render inline code', () => {
      const result = renderMarkdown('`code`')
      expect(result).toContain('<code>')
      expect(result).toContain('code')
    })

    it('should render code blocks', () => {
      const result = renderMarkdown('```javascript\nconst x = 1;\n```')
      expect(result).toContain('<pre')
      expect(result).toContain('<code')
      expect(result).toContain('const x = 1;')
    })

    it('should render blockquotes', () => {
      const result = renderMarkdown('> Quote')
      expect(result).toContain('<blockquote>')
      expect(result).toContain('Quote')
    })

    it('should render horizontal rules', () => {
      const result = renderMarkdown('---')
      expect(result).toContain('<hr')
    })

    it('should render line breaks', () => {
      const result = renderMarkdown('Line 1\n\nLine 2')
      expect(result).toContain('<p>')
      expect(result).toContain('Line 1')
      expect(result).toContain('Line 2')
    })

    it('should handle empty string', () => {
      expect(renderMarkdown('')).toBe('')
    })

    it('should handle null input', () => {
      expect(renderMarkdown(null as unknown as string)).toBe('')
    })

    it('should handle undefined input', () => {
      expect(renderMarkdown(undefined as unknown as string)).toBe('')
    })
  })
})
