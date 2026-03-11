/**
 * Case Converter Tool
 *
 * Converts text between various case formats
 */

/**
 * Converts text to camelCase
 *
 * @param text - Input text
 * @returns camelCase text
 *
 * @MX:NOTE - Handles various input formats: kebab-case, snake_case, PascalCase
 */
export function toCamelCase(text: string): string {
  // Replace all separators with space
  const spaced = text.replace(/[_-]/g, ' ').replace(/[^a-zA-Z0-9\s]/g, ' ')
  // Split by spaces and handle camelCase/PascalCase
  const words: string[] = []
  let currentWord = ''

  for (let i = 0; i < spaced.length; i++) {
    const char = spaced[i]
    if (char === ' ') {
      if (currentWord) {
        words.push(currentWord)
        currentWord = ''
      }
    } else if (/[A-Z]/.test(char) && currentWord && /[a-z0-9]$/.test(currentWord)) {
      words.push(currentWord)
      currentWord = char
    } else {
      currentWord += char
    }
  }
  if (currentWord) {
    words.push(currentWord)
  }

  return words
    .map((word, index) => {
      if (index === 0) {
        return word.toLowerCase()
      }
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    })
    .join('')
}

/**
 * Converts text to snake_case
 *
 * @param text - Input text
 * @returns snake_case text
 *
 * @MX:NOTE - Handles various input formats: camelCase, PascalCase, kebab-case
 */
export function toSnakeCase(text: string): string {
  // Replace separators with underscore, add underscore before capital letters, lowercase
  const withUnderscores = text.replace(/[-\s]/g, '_').replace(/([a-z0-9])([A-Z])/g, '$1_$2')
  return withUnderscores
    .replace(/[^a-zA-Z0-9_]/g, '')
    .replace(/^_+|_+$/g, '')
    .toLowerCase()
}

/**
 * Converts text to kebab-case
 *
 * @param text - Input text
 * @returns kebab-case text
 *
 * @MX:NOTE - Handles various input formats: camelCase, PascalCase, snake_case
 */
export function toKebabCase(text: string): string {
  // Replace separators with hyphen, add hyphen before capital letters, lowercase
  const withHyphens = text.replace(/[_\s]/g, '-').replace(/([a-z0-9])([A-Z])/g, '$1-$2')
  return withHyphens
    .replace(/[^a-zA-Z0-9-]/g, '')
    .replace(/^-+|-+$/g, '')
    .toLowerCase()
}

/**
 * Converts text to PascalCase
 *
 * @param text - Input text
 * @returns PascalCase text
 *
 * @MX:NOTE - Handles various input formats: camelCase, kebab-case, snake_case
 */
export function toPascalCase(text: string): string {
  // Replace all separators with space
  const spaced = text.replace(/[_-]/g, ' ').replace(/[^a-zA-Z0-9\s]/g, ' ')
  // Split by spaces and handle camelCase/PascalCase
  const words: string[] = []
  let currentWord = ''

  for (let i = 0; i < spaced.length; i++) {
    const char = spaced[i]
    if (char === ' ') {
      if (currentWord) {
        words.push(currentWord)
        currentWord = ''
      }
    } else if (/[A-Z]/.test(char) && currentWord && /[a-z0-9]$/.test(currentWord)) {
      words.push(currentWord)
      currentWord = char
    } else {
      currentWord += char
    }
  }
  if (currentWord) {
    words.push(currentWord)
  }

  return words
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join('')
}

/**
 * Converts text to SCREAMING_SNAKE_CASE
 *
 * @param text - Input text
 * @returns SCREAMING_SNAKE_CASE text
 */
export function toScreamingSnakeCase(text: string): string {
  return toSnakeCase(text).toUpperCase()
}

export interface CaseConversionResult {
  camelCase: string
  snakeCase: string
  kebabCase: string
  pascalCase: string
  screamingSnakeCase: string
}

/**
 * Converts text to all case formats
 *
 * @param text - Input text
 * @returns Object with all case conversions
 */
export function convertAllCases(text: string): CaseConversionResult {
  return {
    camelCase: toCamelCase(text),
    snakeCase: toSnakeCase(text),
    kebabCase: toKebabCase(text),
    pascalCase: toPascalCase(text),
    screamingSnakeCase: toScreamingSnakeCase(text),
  }
}
