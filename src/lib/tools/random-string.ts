/**
 * 랜덤 문자열 생성기
 *
 * @MX:NOTE - 브라우저 네이티브 API 사용 (crypto.getRandomValues)
 * @MX:ANCHOR - SPEC-TOOLS-002: 랜덤 문자열 생성기 기능
 * @MX:REASON - 다양한 문자셋으로 랜덤 문자열 생성 필요
 */

/**
 * 랜덤 문자열 생성 옵션
 */
export interface RandomStringOptions {
  includeUppercase: boolean
  includeLowercase: boolean
  includeNumbers: boolean
  includeSpecialChars: boolean
}

/**
 * 문자셋 정의
 */
const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz'
const NUMBERS = '0123456789'
const SPECIAL_CHARS = '!@#$%^&*()_+-=[]{}|;:,.<>?'

/**
 * 지정된 길이와 옵션으로 랜덤 문자열을 생성합니다
 *
 * @param length - 생성할 문자열 길이 (1-1000)
 * @param options - 문자셋 옵션
 * @returns 랜덤 문자열
 * @throws {Error} 유효하지 않은 길이나 옵션인 경우
 */
export const generateRandomString = (
  length: number,
  options: RandomStringOptions
): string => {
  // 길이 유효성 검사
  if (length < 1 || length > 1000) {
    throw new Error('Length must be between 1 and 1000')
  }

  // 최소 하나의 문자 타입 선택 검사
  if (
    !options.includeUppercase &&
    !options.includeLowercase &&
    !options.includeNumbers &&
    !options.includeSpecialChars
  ) {
    throw new Error('At least one character type must be selected')
  }

  // 사용할 문자셋 구성
  let charset = ''
  if (options.includeUppercase) charset += UPPERCASE
  if (options.includeLowercase) charset += LOWERCASE
  if (options.includeNumbers) charset += NUMBERS
  if (options.includeSpecialChars) charset += SPECIAL_CHARS

  // 랜덤 문자열 생성
  const result = new Array(length)
  const charsetLength = charset.length

  // 암호학적으로 안전한 난수 생성
  const randomValues = new Uint32Array(length)
  crypto.getRandomValues(randomValues)

  for (let i = 0; i < length; i++) {
    result[i] = charset[randomValues[i] % charsetLength]
  }

  return result.join('')
}
