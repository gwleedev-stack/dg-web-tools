/**
 * Password Generator Tool
 *
 * Generates random passwords with configurable options
 * Validates password strength
 */

/**
 * Character sets for password generation
 */
export const CHAR_SETS = {
  uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  lowercase: 'abcdefghijklmnopqrstuvwxyz',
  numbers: '0123456789',
  special: '!@#$%^&*()_+-=[]{}|;:,.<>?',
} as const

export type CharSetOption = keyof typeof CHAR_SETS

export interface PasswordOptions {
  length: number
  useUppercase: boolean
  useLowercase: boolean
  useNumbers: boolean
  useSpecial: boolean
}

export type PasswordStrength = 'weak' | 'medium' | 'strong'

/**
 * Generates a random password with the specified options
 *
 * @param options - Password generation options
 * @returns Generated password
 *
 * @MX:NOTE - Uses crypto.getRandomValues() for cryptographic randomness
 */
export function generatePassword(options: PasswordOptions): string {
  const {
    length,
    useUppercase,
    useLowercase,
    useNumbers,
    useSpecial,
  } = options

  // Build character pool
  let charPool = ''
  const requiredChars: string[] = []

  if (useUppercase) {
    charPool += CHAR_SETS.uppercase
    requiredChars.push(
      CHAR_SETS.uppercase[Math.floor(Math.random() * CHAR_SETS.uppercase.length)]
    )
  }
  if (useLowercase) {
    charPool += CHAR_SETS.lowercase
    requiredChars.push(
      CHAR_SETS.lowercase[Math.floor(Math.random() * CHAR_SETS.lowercase.length)]
    )
  }
  if (useNumbers) {
    charPool += CHAR_SETS.numbers
    requiredChars.push(
      CHAR_SETS.numbers[Math.floor(Math.random() * CHAR_SETS.numbers.length)]
    )
  }
  if (useSpecial) {
    charPool += CHAR_SETS.special
    requiredChars.push(
      CHAR_SETS.special[Math.floor(Math.random() * CHAR_SETS.special.length)]
    )
  }

  // Ensure at least one character set is selected
  if (charPool.length === 0) {
    throw new Error('At least one character set must be selected')
  }

  // Generate random characters
  const array = new Uint32Array(length)
  crypto.getRandomValues(array)

  let password = ''
  for (let i = 0; i < length; i++) {
    password += charPool[array[i] % charPool.length]
  }

  // Replace some characters with required characters to ensure all sets are represented
  if (requiredChars.length > 0 && length >= requiredChars.length) {
    const passwordArray = password.split('')
    for (let i = 0; i < requiredChars.length; i++) {
      const randomIndex = Math.floor(Math.random() * passwordArray.length)
      passwordArray[randomIndex] = requiredChars[i]
    }
    password = passwordArray.join('')
  }

  return password
}

/**
 * Calculates password strength based on various criteria
 *
 * @param password - Password to evaluate
 * @returns Password strength rating
 *
 * @MX:NOTE - Simple heuristic-based strength calculation
 */
export function calculatePasswordStrength(password: string): PasswordStrength {
  if (password.length === 0) {
    return 'weak'
  }

  // Count character types present
  let charTypes = 0
  if (/[a-z]/.test(password)) charTypes += 1
  if (/[A-Z]/.test(password)) charTypes += 1
  if (/[0-9]/.test(password)) charTypes += 1
  if (/[^a-zA-Z0-9]/.test(password)) charTypes += 1

  // Determine strength based on length and character types
  // Strong: 12+ chars with 3+ types, or 9+ chars with 4 types, or 9+ chars with 3 types
  if (password.length >= 12 && charTypes >= 3) return 'strong'
  if (password.length >= 9 && charTypes >= 3) return 'strong'
  if (password.length >= 9 && charTypes === 4) return 'strong'

  // Medium: 8+ chars with 2+ types
  if (password.length >= 8 && charTypes >= 2) return 'medium'

  // Weak: everything else
  return 'weak'
}

/**
 * Gets password strength label in Korean
 *
 * @param strength - Password strength rating
 * @returns Korean label for the strength
 */
export function getPasswordStrengthLabel(strength: PasswordStrength): string {
  const labels: Record<PasswordStrength, string> = {
    weak: '약함',
    medium: '보통',
    strong: '강함',
  }
  return labels[strength]
}

/**
 * Gets password strength color class
 *
 * @param strength - Password strength rating
 * @returns Tailwind CSS color classes
 */
export function getPasswordStrengthColor(
  strength: PasswordStrength
): {
  badge: string
  text: string
} {
  const colors: Record<
    PasswordStrength,
    { badge: string; text: string }
  > = {
    weak: {
      badge: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      text: 'text-red-600 dark:text-red-400',
    },
    medium: {
      badge: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
      text: 'text-yellow-600 dark:text-yellow-400',
    },
    strong: {
      badge: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      text: 'text-green-600 dark:text-green-400',
    },
  }
  return colors[strength]
}
