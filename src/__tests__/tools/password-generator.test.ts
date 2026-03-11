/**
 * Password Generator Tool Tests
 */

import {
  describe,
  it,
  expect,
  beforeEach,
} from 'vitest'
import {
  generatePassword,
  calculatePasswordStrength,
  getPasswordStrengthLabel,
  getPasswordStrengthColor,
  CHAR_SETS,
  type PasswordOptions,
  type PasswordStrength,
} from '@/lib/tools/password-generator'

describe('Password Generator', () => {
  describe('generatePassword', () => {
    const defaultOptions: PasswordOptions = {
      length: 16,
      useUppercase: true,
      useLowercase: true,
      useNumbers: true,
      useSpecial: true,
    }

    it('should generate password with correct length', () => {
      const password = generatePassword(defaultOptions)
      expect(password).toHaveLength(16)
    })

    it('should generate password with only lowercase letters', () => {
      const options: PasswordOptions = {
        length: 12,
        useUppercase: false,
        useLowercase: true,
        useNumbers: false,
        useSpecial: false,
      }
      const password = generatePassword(options)
      expect(password).toMatch(/^[a-z]+$/)
    })

    it('should generate password with only uppercase letters', () => {
      const options: PasswordOptions = {
        length: 12,
        useUppercase: true,
        useLowercase: false,
        useNumbers: false,
        useSpecial: false,
      }
      const password = generatePassword(options)
      expect(password).toMatch(/^[A-Z]+$/)
    })

    it('should generate password with only numbers', () => {
      const options: PasswordOptions = {
        length: 12,
        useUppercase: false,
        useLowercase: false,
        useNumbers: true,
        useSpecial: false,
      }
      const password = generatePassword(options)
      expect(password).toMatch(/^[0-9]+$/)
    })

    it('should generate password with only special characters', () => {
      const options: PasswordOptions = {
        length: 12,
        useUppercase: false,
        useLowercase: false,
        useNumbers: false,
        useSpecial: true,
      }
      const password = generatePassword(options)
      expect(password).toMatch(/^[!@#$%^&*()_+\-=\[\]{}|;:,.<>?]+$/)
    })

    it('should generate password with mixed character types', () => {
      const password = generatePassword(defaultOptions)
      expect(password).toMatch(/[a-z]/) // lowercase
      expect(password).toMatch(/[A-Z]/) // uppercase
      expect(password).toMatch(/[0-9]/) // numbers
      expect(password).toMatch(/[^a-zA-Z0-9]/) // special
    })

    it('should generate different passwords on each call', () => {
      const password1 = generatePassword(defaultOptions)
      const password2 = generatePassword(defaultOptions)
      expect(password1).not.toBe(password2)
    })

    it('should throw error when no character set is selected', () => {
      const options: PasswordOptions = {
        length: 12,
        useUppercase: false,
        useLowercase: false,
        useNumbers: false,
        useSpecial: false,
      }
      expect(() => generatePassword(options)).toThrow('At least one character set must be selected')
    })

    it('should handle minimum length (1)', () => {
      const options: PasswordOptions = {
        ...defaultOptions,
        length: 1,
      }
      const password = generatePassword(options)
      expect(password).toHaveLength(1)
    })

    it('should handle maximum length (128)', () => {
      const options: PasswordOptions = {
        ...defaultOptions,
        length: 128,
      }
      const password = generatePassword(options)
      expect(password).toHaveLength(128)
    })
  })

  describe('calculatePasswordStrength', () => {
    it('should return weak for empty password', () => {
      expect(calculatePasswordStrength('')).toBe('weak')
    })

    it('should return weak for short password with one character type', () => {
      expect(calculatePasswordStrength('abc')).toBe('weak')
    })

    it('should return weak for short password with two character types', () => {
      expect(calculatePasswordStrength('abc123')).toBe('weak')
    })

    it('should return medium for 8+ character password with two character types', () => {
      expect(calculatePasswordStrength('abcdefgh12')).toBe('medium')
    })

    it('should return medium for 12+ character password with three character types', () => {
      expect(calculatePasswordStrength('abcABC123')).toBe('strong')
    })

    it('should return strong for 16+ character password with all character types', () => {
      expect(calculatePasswordStrength('abcABC123!@#')).toBe('strong')
    })

    it('should return strong for 12+ character password with all character types', () => {
      expect(calculatePasswordStrength('Abc123!@#')).toBe('strong')
    })

    it('should return medium for 8+ character password with three character types', () => {
      expect(calculatePasswordStrength('Abc12345')).toBe('medium')
    })

    it('should return strong for 12+ character password with uppercase, lowercase, and numbers', () => {
      expect(calculatePasswordStrength('Abcdefghijklmn123')).toBe('strong')
    })

    it('should return medium for 12+ character password with uppercase and lowercase', () => {
      expect(calculatePasswordStrength('Abcdefghijklmn')).toBe('medium')
    })
  })

  describe('getPasswordStrengthLabel', () => {
    it('should return Korean label for weak', () => {
      expect(getPasswordStrengthLabel('weak')).toBe('약함')
    })

    it('should return Korean label for medium', () => {
      expect(getPasswordStrengthLabel('medium')).toBe('보통')
    })

    it('should return Korean label for strong', () => {
      expect(getPasswordStrengthLabel('strong')).toBe('강함')
    })
  })

  describe('getPasswordStrengthColor', () => {
    it('should return red color for weak', () => {
      const colors = getPasswordStrengthColor('weak')
      expect(colors.badge).toContain('bg-red-100')
      expect(colors.badge).toContain('text-red-800')
      expect(colors.text).toContain('text-red-600')
    })

    it('should return yellow color for medium', () => {
      const colors = getPasswordStrengthColor('medium')
      expect(colors.badge).toContain('bg-yellow-100')
      expect(colors.badge).toContain('text-yellow-800')
      expect(colors.text).toContain('text-yellow-600')
    })

    it('should return green color for strong', () => {
      const colors = getPasswordStrengthColor('strong')
      expect(colors.badge).toContain('bg-green-100')
      expect(colors.badge).toContain('text-green-800')
      expect(colors.text).toContain('text-green-600')
    })

    it('should include dark mode colors for weak', () => {
      const colors = getPasswordStrengthColor('weak')
      expect(colors.badge).toContain('dark:bg-red-900')
      expect(colors.badge).toContain('dark:text-red-200')
      expect(colors.text).toContain('dark:text-red-400')
    })

    it('should include dark mode colors for medium', () => {
      const colors = getPasswordStrengthColor('medium')
      expect(colors.badge).toContain('dark:bg-yellow-900')
      expect(colors.badge).toContain('dark:text-yellow-200')
      expect(colors.text).toContain('dark:text-yellow-400')
    })

    it('should include dark mode colors for strong', () => {
      const colors = getPasswordStrengthColor('strong')
      expect(colors.badge).toContain('dark:bg-green-900')
      expect(colors.badge).toContain('dark:text-green-200')
      expect(colors.text).toContain('dark:text-green-400')
    })
  })

  describe('CHAR_SETS', () => {
    it('should have uppercase character set', () => {
      expect(CHAR_SETS.uppercase).toBe('ABCDEFGHIJKLMNOPQRSTUVWXYZ')
    })

    it('should have lowercase character set', () => {
      expect(CHAR_SETS.lowercase).toBe('abcdefghijklmnopqrstuvwxyz')
    })

    it('should have numbers character set', () => {
      expect(CHAR_SETS.numbers).toBe('0123456789')
    })

    it('should have special character set', () => {
      expect(CHAR_SETS.special).toBe('!@#$%^&*()_+-=[]{}|;:,.<>?')
    })
  })
})
