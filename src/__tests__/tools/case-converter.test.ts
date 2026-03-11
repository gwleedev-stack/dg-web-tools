/**
 * Case Converter Tool Tests
 */

import { describe, it, expect } from 'vitest'
import {
  toCamelCase,
  toSnakeCase,
  toKebabCase,
  toPascalCase,
  toScreamingSnakeCase,
  convertAllCases,
  type CaseConversionResult,
} from '@/lib/tools/case-converter'

describe('Case Converter', () => {
  describe('toCamelCase', () => {
    it('should convert plain text to camelCase', () => {
      expect(toCamelCase('hello world')).toBe('helloWorld')
    })

    it('should convert kebab-case to camelCase', () => {
      expect(toCamelCase('hello-world')).toBe('helloWorld')
    })

    it('should convert snake_case to camelCase', () => {
      expect(toCamelCase('hello_world')).toBe('helloWorld')
    })

    it('should convert PascalCase to camelCase', () => {
      expect(toCamelCase('HelloWorld')).toBe('helloWorld')
    })

    it('should handle multiple words', () => {
      expect(toCamelCase('hello world test')).toBe('helloWorldTest')
    })

    it('should handle special characters', () => {
      expect(toCamelCase('hello@world!test')).toBe('helloWorldTest')
    })

    it('should handle numbers', () => {
      expect(toCamelCase('hello123world')).toBe('hello123world')
    })

    it('should handle empty string', () => {
      expect(toCamelCase('')).toBe('')
    })

    it('should handle single word', () => {
      expect(toCamelCase('hello')).toBe('hello')
    })

    it('should handle leading/trailing spaces', () => {
      expect(toCamelCase('  hello world  ')).toBe('helloWorld')
    })
  })

  describe('toSnakeCase', () => {
    it('should convert camelCase to snake_case', () => {
      expect(toSnakeCase('helloWorld')).toBe('hello_world')
    })

    it('should convert PascalCase to snake_case', () => {
      expect(toSnakeCase('HelloWorld')).toBe('hello_world')
    })

    it('should convert kebab-case to snake_case', () => {
      expect(toSnakeCase('hello-world')).toBe('hello_world')
    })

    it('should convert plain text to snake_case', () => {
      expect(toSnakeCase('hello world')).toBe('hello_world')
    })

    it('should handle multiple words', () => {
      expect(toSnakeCase('helloWorldTest')).toBe('hello_world_test')
    })

    it('should handle special characters', () => {
      expect(toSnakeCase('hello@world!test')).toBe('helloworldtest')
    })

    it('should handle numbers', () => {
      expect(toSnakeCase('hello123World')).toBe('hello123_world')
    })

    it('should handle empty string', () => {
      expect(toSnakeCase('')).toBe('')
    })

    it('should handle single word', () => {
      expect(toSnakeCase('hello')).toBe('hello')
    })

    it('should handle leading/trailing spaces', () => {
      expect(toSnakeCase('  hello world  ')).toBe('hello_world')
    })
  })

  describe('toKebabCase', () => {
    it('should convert camelCase to kebab-case', () => {
      expect(toKebabCase('helloWorld')).toBe('hello-world')
    })

    it('should convert PascalCase to kebab-case', () => {
      expect(toKebabCase('HelloWorld')).toBe('hello-world')
    })

    it('should convert snake_case to kebab-case', () => {
      expect(toKebabCase('hello_world')).toBe('hello-world')
    })

    it('should convert plain text to kebab-case', () => {
      expect(toKebabCase('hello world')).toBe('hello-world')
    })

    it('should handle multiple words', () => {
      expect(toKebabCase('helloWorldTest')).toBe('hello-world-test')
    })

    it('should handle special characters', () => {
      expect(toKebabCase('hello@world!test')).toBe('helloworldtest')
    })

    it('should handle numbers', () => {
      expect(toKebabCase('hello123World')).toBe('hello123-world')
    })

    it('should handle empty string', () => {
      expect(toKebabCase('')).toBe('')
    })

    it('should handle single word', () => {
      expect(toKebabCase('hello')).toBe('hello')
    })

    it('should handle leading/trailing spaces', () => {
      expect(toKebabCase('  hello world  ')).toBe('hello-world')
    })
  })

  describe('toPascalCase', () => {
    it('should convert camelCase to PascalCase', () => {
      expect(toPascalCase('helloWorld')).toBe('HelloWorld')
    })

    it('should convert snake_case to PascalCase', () => {
      expect(toPascalCase('hello_world')).toBe('HelloWorld')
    })

    it('should convert kebab-case to PascalCase', () => {
      expect(toPascalCase('hello-world')).toBe('HelloWorld')
    })

    it('should convert plain text to PascalCase', () => {
      expect(toPascalCase('hello world')).toBe('HelloWorld')
    })

    it('should handle multiple words', () => {
      expect(toPascalCase('hello world test')).toBe('HelloWorldTest')
    })

    it('should handle special characters', () => {
      expect(toPascalCase('hello@world!test')).toBe('HelloWorldTest')
    })

    it('should handle numbers', () => {
      expect(toPascalCase('hello123world')).toBe('Hello123world')
    })

    it('should handle empty string', () => {
      expect(toPascalCase('')).toBe('')
    })

    it('should handle single word', () => {
      expect(toPascalCase('hello')).toBe('Hello')
    })

    it('should handle leading/trailing spaces', () => {
      expect(toPascalCase('  hello world  ')).toBe('HelloWorld')
    })
  })

  describe('toScreamingSnakeCase', () => {
    it('should convert camelCase to SCREAMING_SNAKE_CASE', () => {
      expect(toScreamingSnakeCase('helloWorld')).toBe('HELLO_WORLD')
    })

    it('should convert PascalCase to SCREAMING_SNAKE_CASE', () => {
      expect(toScreamingSnakeCase('HelloWorld')).toBe('HELLO_WORLD')
    })

    it('should convert kebab-case to SCREAMING_SNAKE_CASE', () => {
      expect(toScreamingSnakeCase('hello-world')).toBe('HELLO_WORLD')
    })

    it('should convert snake_case to SCREAMING_SNAKE_CASE', () => {
      expect(toScreamingSnakeCase('hello_world')).toBe('HELLO_WORLD')
    })

    it('should convert plain text to SCREAMING_SNAKE_CASE', () => {
      expect(toScreamingSnakeCase('hello world')).toBe('HELLO_WORLD')
    })

    it('should handle multiple words', () => {
      expect(toScreamingSnakeCase('hello world test')).toBe('HELLO_WORLD_TEST')
    })

    it('should handle special characters', () => {
      expect(toScreamingSnakeCase('hello@world!test')).toBe('HELLOWORLDTEST')
    })

    it('should handle numbers', () => {
      expect(toScreamingSnakeCase('hello123world')).toBe('HELLO123WORLD')
    })

    it('should handle empty string', () => {
      expect(toScreamingSnakeCase('')).toBe('')
    })

    it('should handle single word', () => {
      expect(toScreamingSnakeCase('hello')).toBe('HELLO')
    })
  })

  describe('convertAllCases', () => {
    it('should convert to all case formats', () => {
      const result = convertAllCases('hello world')

      expect(result).toEqual({
        camelCase: 'helloWorld',
        snakeCase: 'hello_world',
        kebabCase: 'hello-world',
        pascalCase: 'HelloWorld',
        screamingSnakeCase: 'HELLO_WORLD',
      })
    })

    it('should handle empty string', () => {
      const result = convertAllCases('')

      expect(result).toEqual({
        camelCase: '',
        snakeCase: '',
        kebabCase: '',
        pascalCase: '',
        screamingSnakeCase: '',
      })
    })

    it('should handle single word', () => {
      const result = convertAllCases('hello')

      expect(result).toEqual({
        camelCase: 'hello',
        snakeCase: 'hello',
        kebabCase: 'hello',
        pascalCase: 'Hello',
        screamingSnakeCase: 'HELLO',
      })
    })

    it('should handle complex input', () => {
      const result = convertAllCases('HelloWorldTest123')

      expect(result).toEqual({
        camelCase: 'helloWorldTest123',
        snakeCase: 'hello_world_test123',
        kebabCase: 'hello-world-test123',
        pascalCase: 'HelloWorldTest123',
        screamingSnakeCase: 'HELLO_WORLD_TEST123',
      })
    })
  })
})
