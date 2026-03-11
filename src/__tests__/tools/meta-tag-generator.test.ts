/**
 * Meta Tag Generator Tool Tests
 */

import { describe, it, expect } from 'vitest'
import {
  generateMetaTags,
  generateOpenGraphTags,
  generateTwitterCardTags,
  type MetaTagConfig,
} from '@/lib/tools/meta-tag-generator'

describe('Meta Tag Generator', () => {
  const config: MetaTagConfig = {
    title: 'Test Page',
    description: 'Test description',
    url: 'https://example.com',
    image: 'https://example.com/image.jpg',
    type: 'website',
    siteName: 'Example Site',
    twitterCard: 'summary_large_image',
  }

  describe('generateMetaTags', () => {
    it('should generate basic meta tags', () => {
      const tags = generateMetaTags(config)
      expect(tags).toContain('<meta name="description"')
      expect(tags).toContain('Test description')
      expect(tags).toContain('<meta name="robots"')
    })

    it('should include title', () => {
      const tags = generateMetaTags(config)
      expect(tags).toContain('<title>Test Page</title>')
    })

    it('should include viewport', () => {
      const tags = generateMetaTags(config)
      expect(tags).toContain('<meta name="viewport"')
    })

    it('should handle empty config', () => {
      const tags = generateMetaTags({})
      expect(tags).toContain('<meta name="viewport"')
    })

    it('should handle null config', () => {
      const tags = generateMetaTags(null as unknown as MetaTagConfig)
      expect(tags).toContain('<meta name="viewport"')
    })
  })

  describe('generateOpenGraphTags', () => {
    it('should generate OG tags', () => {
      const tags = generateOpenGraphTags(config)
      expect(tags).toContain('<meta property="og:title"')
      expect(tags).toContain('Test Page')
      expect(tags).toContain('<meta property="og:type"')
      expect(tags).toContain('website')
    })

    it('should include OG description', () => {
      const tags = generateOpenGraphTags(config)
      expect(tags).toContain('<meta property="og:description"')
      expect(tags).toContain('Test description')
    })

    it('should include OG image', () => {
      const tags = generateOpenGraphTags(config)
      expect(tags).toContain('<meta property="og:image"')
      expect(tags).toContain('https://example.com/image.jpg')
    })

    it('should include OG URL', () => {
      const tags = generateOpenGraphTags(config)
      expect(tags).toContain('<meta property="og:url"')
      expect(tags).toContain('https://example.com')
    })

    it('should include OG site name', () => {
      const tags = generateOpenGraphTags(config)
      expect(tags).toContain('<meta property="og:site_name"')
      expect(tags).toContain('Example Site')
    })

    it('should handle empty config', () => {
      const tags = generateOpenGraphTags({})
      expect(tags).toContain('<meta property="og:type"')
    })
  })

  describe('generateTwitterCardTags', () => {
    it('should generate Twitter card tags', () => {
      const tags = generateTwitterCardTags(config)
      expect(tags).toContain('<meta name="twitter:card"')
      expect(tags).toContain('summary_large_image')
    })

    it('should include Twitter title', () => {
      const tags = generateTwitterCardTags(config)
      expect(tags).toContain('<meta name="twitter:title"')
      expect(tags).toContain('Test Page')
    })

    it('should include Twitter description', () => {
      const tags = generateTwitterCardTags(config)
      expect(tags).toContain('<meta name="twitter:description"')
      expect(tags).toContain('Test description')
    })

    it('should include Twitter image', () => {
      const tags = generateTwitterCardTags(config)
      expect(tags).toContain('<meta name="twitter:image"')
      expect(tags).toContain('https://example.com/image.jpg')
    })

    it('should handle empty config', () => {
      const tags = generateTwitterCardTags({})
      expect(tags).toContain('<meta name="twitter:card"')
    })
  })
})
