/**
 * 코드 포매팅 도구
 *
 * @MX:NOTE - Prettier 라이브러리 사용하여 클라이언트 사이드 코드 포매팅
 * @MX:ANCHOR - REQ-TOOL-001: 코드 포맷팅 기능 제공
 * @MX:REASON - 여러 도구에서 포맷팅 기능 필요 (UI 컴포넌트 등)
 */

import { format } from 'prettier'

export interface FormatResult {
  output: string
  error?: string
}

export type FormatterLanguage = 'html' | 'css' | 'javascript' | 'json'

/**
 * 코드를 포맷팅합니다
 *
 * @param code - 포맷팅할 코드
 * @param lang - 언어 타입 (html, css, javascript, json)
 * @param indent - 들여쓰기 크기 (기본값: 2)
 * @returns 포맷팅된 결과 또는 오류 메시지
 */
export const formatCode = async (
  code: string,
  lang: FormatterLanguage,
  indent: number = 2
): Promise<FormatResult> => {
  try {
    // 빈 문자열 처리
    if (!code || code.trim().length === 0) {
      return { output: '' }
    }

    // Prettier 파서 옵션 설정
    const parserOptions: Record<string, unknown> = {
      printWidth: 80,
      tabWidth: indent,
      useTabs: false,
      semi: true,
      singleQuote: false,
      trailingComma: 'es5',
      bracketSpacing: true,
    }

    // 언어별 파서 설정
    let parser: string
    switch (lang) {
      case 'html':
        parser = 'html'
        break
      case 'css':
        parser = 'css'
        break
      case 'javascript':
        parser = 'babel'
        break
      case 'json':
        parser = 'json'
        break
      default:
        return { output: '', error: `지원하지 않는 언어: ${lang}` }
    }

    // Prettier로 포맷팅
    const formatted = await format(code, {
      parser,
      ...parserOptions,
    })

    return { output: formatted }
  } catch (error) {
    // 포맷팅 오류 처리
    const errorMessage = error instanceof Error ? error.message : String(error)
    return { output: '', error: errorMessage }
  }
}
