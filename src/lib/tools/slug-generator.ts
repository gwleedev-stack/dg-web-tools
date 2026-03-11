/**
 * 슬러그 생성기
 *
 * @MX:NOTE - 한국어 로마자화, URL-friendly 슬러그 변환
 * @MX:ANCHOR - SPEC-TOOLS-002: 슬러그 생성기 기능
 * @MX:REASON - 텍스트를 URL-friendly 슬러그로 변환 필요
 */

/**
 * 한국어 초성/중성/종성 범위
 */
const HANGUL_RANGE_START = 0xac00
const HANGUL_RANGE_END = 0xd7a3
const CHOSUNG_RANGE_START = 0x1100
const CHOSUNG_RANGE_END = 0x1112
const JUNGsung_RANGE_START = 0x1161
const JUNGsung_RANGE_END = 0x1175
const JONGSUNG_RANGE_START = 0x11a7
const JONGSUNG_RANGE_END = 0x11c2

/**
 * 초성 표
 */
const CHOSUNG = [
  'g',
  'kk',
  'n',
  'd',
  'tt',
  'l',
  'm',
  'b',
  'pp',
  's',
  'ss',
  'ng',
  'j',
  'jj',
  'ch',
  'k',
  't',
  'p',
  'h',
]

/**
 * 중성 표
 */
const JUNGSUNG = [
  'a',
  'ae',
  'ya',
  'yae',
  'eo',
  'e',
  'yeo',
  'ye',
  'o',
  'wa',
  'wae',
  'oe',
  'yo',
  'u',
  'weo',
  'we',
  'wi',
  'yu',
  'eu',
  'ui',
  'i',
]

/**
 * 종성 표
 */
const JONGSUNG = [
  '',
  'k',
  'ks',
  'n',
  'nj',
  'nh',
  't',
  'l',
  'lg',
  'lm',
  'lb',
  'ls',
  'lt',
  'lp',
  'lh',
  'm',
  'p',
  'bs',
  'ss',
  'ng',
  'j',
  'ch',
  'k',
  't',
  'p',
  'h',
]

/**
 * 한글 음절을 로마자로 변환
 *
 * @param char - 한글 문자
 * @returns 로마자 표현
 */
const hangulToRoman = (char: string): string => {
  const code = char.charCodeAt(0)

  // 완성형 한글인 경우
  if (code >= HANGUL_RANGE_START && code <= HANGUL_RANGE_END) {
    const syllableIndex = code - HANGUL_RANGE_START
    const chosungIndex = Math.floor(syllableIndex / (21 * 28))
    const jungsungIndex = Math.floor((syllableIndex % (21 * 28)) / 28)
    const jongsungIndex = syllableIndex % 28

    let result = ''
    result += CHOSUNG[chosungIndex]
    result += JUNGSUNG[jungsungIndex]
    if (jongsungIndex > 0) {
      result += JONGSUNG[jongsungIndex]
    }

    return result
  }

  // 자모인 경우
  if (code >= CHOSUNG_RANGE_START && code <= CHOSUNG_RANGE_END) {
    return CHOSUNG[code - CHOSUNG_RANGE_START]
  }
  if (code >= JUNGsung_RANGE_START && code <= JUNGsung_RANGE_END) {
    return JUNGSUNG[code - JUNGsung_RANGE_START]
  }
  if (code >= JONGSUNG_RANGE_START && code <= JONGSUNG_RANGE_END) {
    return JONGSUNG[code - JONGSUNG_RANGE_START]
  }

  return char
}

/**
 * 텍스트를 URL-friendly 슬러그로 변환합니다
 * 한국어는 로마자로 변환됩니다
 *
 * @param text - 변환할 텍스트
 * @returns URL-friendly 슬러그
 */
export const generateSlug = (text: string): string => {
  if (!text) return ''

  // 한글을 로마자로 변환
  let result = ''
  for (let i = 0; i < text.length; i++) {
    result += hangulToRoman(text[i])
  }

  // 소문자로 변환
  result = result.toLowerCase()

  // 특수 문자를 하이픈으로 변환 (알파벳, 숫자, 공백 제외)
  result = result.replace(/[^a-z0-9\s-_]/g, '-')

  // 공백과 밑줄을 하이픈으로 변환
  result = result.replace(/[\s_]+/g, '-')

  // 연속된 하이픈을 단일 하이픈으로
  result = result.replace(/-+/g, '-')

  // 앞뒤 하이픈 제거
  result = result.replace(/^-+|-+$/g, '')

  return result
}
