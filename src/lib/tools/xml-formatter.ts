/**
 * XML 포매터 도구
 *
 * @MX:NOTE - 순수 JS로 XML 파싱 및 포맷팅 구현 (브라우저 DOMParser 없이도 동작)
 * @MX:ANCHOR - REQ-TOOL-XML-001: XML 포맷팅, 최소화, 유효성 검사 기능 제공
 * @MX:REASON - 서버/클라이언트 모두에서 동작해야 하므로 순수 JS 구현 사용
 */

export interface XmlValidationResult {
  valid: boolean
  error?: string
}

export interface XmlFormatResult {
  output: string
  error?: string
}

/**
 * XML 태그를 파싱하여 포맷팅에 사용할 토큰 배열로 변환합니다
 */
function tokenizeXml(xml: string): string[] {
  const tokens: string[] = []
  let i = 0
  const len = xml.length

  while (i < len) {
    if (xml[i] === '<') {
      // 태그 시작
      let end = xml.indexOf('>', i)
      if (end === -1) {
        // 닫히지 않은 태그
        tokens.push(xml.slice(i))
        break
      }
      // CDATA 처리
      if (xml.slice(i, i + 9) === '<![CDATA[') {
        const cdataEnd = xml.indexOf(']]>', i)
        if (cdataEnd === -1) {
          tokens.push(xml.slice(i))
          break
        }
        tokens.push(xml.slice(i, cdataEnd + 3))
        i = cdataEnd + 3
        continue
      }
      tokens.push(xml.slice(i, end + 1))
      i = end + 1
    } else {
      // 텍스트 컨텐츠
      const nextTag = xml.indexOf('<', i)
      if (nextTag === -1) {
        tokens.push(xml.slice(i))
        break
      }
      const text = xml.slice(i, nextTag).trim()
      if (text) {
        tokens.push(text)
      }
      i = nextTag
    }
  }

  return tokens
}

/**
 * XML 유효성을 검사합니다 (기본적인 태그 균형 검사)
 *
 * @param xml - 검사할 XML 문자열
 * @returns 유효성 검사 결과
 */
export const validateXml = (xml: string): XmlValidationResult => {
  if (!xml || xml.trim().length === 0) {
    return { valid: false, error: 'XML이 비어있습니다' }
  }

  const trimmed = xml.trim()
  const stack: string[] = []
  let i = 0

  // XML 선언 처리
  if (trimmed.startsWith('<?xml')) {
    const declEnd = trimmed.indexOf('?>')
    if (declEnd === -1) {
      return { valid: false, error: 'XML 선언이 올바르지 않습니다' }
    }
    i = declEnd + 2
  }

  // 태그 파싱 및 스택 검사
  while (i < trimmed.length) {
    if (trimmed[i] === '<') {
      // 주석 처리
      if (trimmed.slice(i, i + 4) === '<!--') {
        const commentEnd = trimmed.indexOf('-->', i)
        if (commentEnd === -1) {
          return { valid: false, error: '주석이 닫히지 않았습니다' }
        }
        i = commentEnd + 3
        continue
      }

      // CDATA 처리
      if (trimmed.slice(i, i + 9) === '<![CDATA[') {
        const cdataEnd = trimmed.indexOf(']]>', i)
        if (cdataEnd === -1) {
          return { valid: false, error: 'CDATA 섹션이 닫히지 않았습니다' }
        }
        i = cdataEnd + 3
        continue
      }

      // 처리 명령 처리
      if (trimmed[i + 1] === '?') {
        const piEnd = trimmed.indexOf('?>', i)
        if (piEnd === -1) {
          return { valid: false, error: '처리 명령이 올바르지 않습니다' }
        }
        i = piEnd + 2
        continue
      }

      // 닫는 태그
      if (trimmed[i + 1] === '/') {
        const end = trimmed.indexOf('>', i)
        if (end === -1) {
          return { valid: false, error: '태그가 올바르지 않습니다' }
        }
        const tagName = trimmed.slice(i + 2, end).trim().split(/\s/)[0]
        if (stack.length === 0 || stack[stack.length - 1] !== tagName) {
          return { valid: false, error: `태그 불일치: </${tagName}>` }
        }
        stack.pop()
        i = end + 1
        continue
      }

      // 여는 태그
      const end = trimmed.indexOf('>', i)
      if (end === -1) {
        return { valid: false, error: '태그가 닫히지 않았습니다' }
      }
      const tagContent = trimmed.slice(i + 1, end)

      // 자체 닫는 태그 또는 여는 태그
      if (!tagContent.endsWith('/')) {
        const tagName = tagContent.trim().split(/[\s/]/)[0]
        if (tagName && !tagName.startsWith('!')) {
          stack.push(tagName)
        }
      }
      i = end + 1
    } else {
      i++
    }
  }

  if (stack.length > 0) {
    return { valid: false, error: `닫히지 않은 태그: <${stack[stack.length - 1]}>` }
  }

  return { valid: true }
}

/**
 * XML을 들여쓰기하여 포맷합니다
 *
 * @param xml - 포맷할 XML 문자열
 * @param indentSize - 들여쓰기 크기 (기본값: 2)
 * @returns 포맷된 결과
 */
export const formatXml = (xml: string, indentSize: number = 2): XmlFormatResult => {
  if (!xml || xml.trim().length === 0) {
    return { output: '' }
  }

  // 유효성 검사
  const validation = validateXml(xml)
  if (!validation.valid) {
    return { output: '', error: validation.error }
  }

  try {
    const indent = ' '.repeat(indentSize)
    let result = ''
    let level = 0
    const tokens = tokenizeXml(xml.trim())

    for (const token of tokens) {
      if (token.startsWith('<?')) {
        // 처리 명령 및 XML 선언
        result += token + '\n'
      } else if (token.startsWith('<!--')) {
        // 주석
        result += indent.repeat(level) + token + '\n'
      } else if (token.startsWith('</')) {
        // 닫는 태그
        level = Math.max(0, level - 1)
        result += indent.repeat(level) + token + '\n'
      } else if (token.startsWith('<') && token.endsWith('/>')) {
        // 자체 닫는 태그
        result += indent.repeat(level) + token + '\n'
      } else if (token.startsWith('<')) {
        // 여는 태그
        result += indent.repeat(level) + token + '\n'
        level++
      } else {
        // 텍스트 컨텐츠
        result += indent.repeat(level) + token + '\n'
      }
    }

    return { output: result.trimEnd() }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error)
    return { output: '', error: `XML 포맷 실패: ${errorMessage}` }
  }
}

/**
 * XML을 최소화합니다 (공백 및 줄바꿈 제거)
 *
 * @param xml - 최소화할 XML 문자열
 * @returns 최소화된 결과
 */
export const minifyXml = (xml: string): XmlFormatResult => {
  if (!xml || xml.trim().length === 0) {
    return { output: '' }
  }

  // 유효성 검사
  const validation = validateXml(xml)
  if (!validation.valid) {
    return { output: '', error: validation.error }
  }

  try {
    // 태그 사이의 공백 제거
    const minified = xml
      .trim()
      .replace(/>\s+</g, '><')
      .replace(/\s+/g, ' ')
      .replace(/> </g, '><')

    return { output: minified }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error)
    return { output: '', error: `XML 최소화 실패: ${errorMessage}` }
  }
}
