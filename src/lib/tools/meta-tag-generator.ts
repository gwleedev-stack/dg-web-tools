/**
 * Meta Tag Generator Tool
 *
 * Generates SEO meta tags, Open Graph, and Twitter Card tags
 */

export interface MetaTagConfig {
  title?: string
  description?: string
  keywords?: string
  url?: string
  image?: string
  type?: 'website' | 'article'
  siteName?: string
  author?: string
  twitterCard?: 'summary' | 'summary_large_image' | 'app' | 'player'
  locale?: string
  noIndex?: boolean
}

/**
 * Generates basic HTML meta tags
 *
 * @param config - Meta tag configuration
 * @returns HTML string with meta tags
 *
 * @MX:NOTE - Includes title, description, viewport, robots
 */
export function generateMetaTags(config: MetaTagConfig | null | undefined): string {
  if (!config) config = {}

  const tags: string[] = []

  // Title tag
  if (config.title) {
    tags.push(`<title>${config.title}</title>`)
  }

  // Description
  if (config.description) {
    tags.push(`<meta name="description" content="${config.description}" />`)
  }

  // Keywords
  if (config.keywords) {
    tags.push(`<meta name="keywords" content="${config.keywords}" />`)
  }

  // Viewport
  tags.push('<meta name="viewport" content="width=device-width, initial-scale=1.0" />')

  // Robots
  if (config.noIndex) {
    tags.push('<meta name="robots" content="noindex, nofollow" />')
  } else {
    tags.push('<meta name="robots" content="index, follow" />')
  }

  // Author
  if (config.author) {
    tags.push(`<meta name="author" content="${config.author}" />`)
  }

  // Canonical URL
  if (config.url) {
    tags.push(`<link rel="canonical" href="${config.url}" />`)
  }

  return tags.join('\n')
}

/**
 * Generates Open Graph meta tags
 *
 * @param config - Meta tag configuration
 * @returns HTML string with OG tags
 *
 * @MX:NOTE - Facebook and other social media
 */
export function generateOpenGraphTags(config: MetaTagConfig | null | undefined): string {
  if (!config) config = {}

  const tags: string[] = []

  // OG type
  tags.push(`<meta property="og:type" content="${config.type || 'website'}" />`)

  // OG title
  if (config.title) {
    tags.push(`<meta property="og:title" content="${config.title}" />`)
  }

  // OG description
  if (config.description) {
    tags.push(`<meta property="og:description" content="${config.description}" />`)
  }

  // OG URL
  if (config.url) {
    tags.push(`<meta property="og:url" content="${config.url}" />`)
  }

  // OG image
  if (config.image) {
    tags.push(`<meta property="og:image" content="${config.image}" />`)
  }

  // OG site name
  if (config.siteName) {
    tags.push(`<meta property="og:site_name" content="${config.siteName}" />`)
  }

  // OG locale
  if (config.locale) {
    tags.push(`<meta property="og:locale" content="${config.locale}" />`)
  }

  return tags.join('\n')
}

/**
 * Generates Twitter Card meta tags
 *
 * @param config - Meta tag configuration
 * @returns HTML string with Twitter card tags
 *
 * @MX:NOTE - Twitter/X social media
 */
export function generateTwitterCardTags(config: MetaTagConfig | null | undefined): string {
  if (!config) config = {}

  const tags: string[] = []

  // Twitter card type
  tags.push(`<meta name="twitter:card" content="${config.twitterCard || 'summary_large_image'}" />`)

  // Twitter title
  if (config.title) {
    tags.push(`<meta name="twitter:title" content="${config.title}" />`)
  }

  // Twitter description
  if (config.description) {
    tags.push(`<meta name="twitter:description" content="${config.description}" />`)
  }

  // Twitter image
  if (config.image) {
    tags.push(`<meta name="twitter:image" content="${config.image}" />`)
  }

  return tags.join('\n')
}
