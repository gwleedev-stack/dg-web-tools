/**
 * Lotto Generator Tool
 *
 * Generates random lottery numbers (Korean Lotto 6/45)
 */

export interface LottoResult {
  id: string
  numbers: number[]
  timestamp: string
}

/**
 * Generates random lotto numbers (6 unique numbers from 1-45)
 *
 * @returns Lotto result object with numbers, id, and timestamp
 *
 * @MX:NOTE - Uses crypto.getRandomValues() for cryptographic randomness
 */
export function generateLottoNumbers(): LottoResult {
  // Generate unique random numbers
  const numbers: number[] = []
  const available = Array.from({ length: 45 }, (_, i) => i + 1)

  for (let i = 0; i < 6; i++) {
    // Generate random index
    const array = new Uint32Array(1)
    crypto.getRandomValues(array)
    const randomIndex = array[0] % available.length

    // Add number to result
    numbers.push(available[randomIndex])

    // Remove from available
    available.splice(randomIndex, 1)
  }

  // Sort numbers
  numbers.sort((a, b) => a - b)

  return {
    id: crypto.randomUUID(),
    numbers,
    timestamp: new Date().toISOString(),
  }
}

/**
 * Generates multiple lotto number sets
 *
 * @param count - Number of sets to generate
 * @returns Array of lotto results
 *
 * @MX:NOTE - Generates independent random sets
 */
export function generateMultipleLotto(count: number): LottoResult[] {
  const results: LottoResult[] = []

  // Validate count
  if (count <= 0) {
    return results
  }

  // Generate specified number of sets
  for (let i = 0; i < count; i++) {
    results.push(generateLottoNumbers())
  }

  return results
}
