/**
 * YAML ↔ JSON 변환 도구
 *
 * @MX:NOTE - js-yaml 패키지를 사용하여 YAML/JSON 상호 변환
 * @MX:ANCHOR - REQ-TOOL-YAML-001: YAML-JSON 양방향 변환 기능 제공
 * @MX:REASON - YAML과 JSON 형식 간 변환 필요
 */
import yaml from 'js-yaml'

export type InputFormat = 'yaml' | 'json' | 'unknown'

export interface ConvertResult {
  output: string
  error?: string
}

/**
 * 입력 문자열의 형식을 자동 감지합니다
 *
 * @param input - 감지할 문자열
 * @returns 감지된 형식
 */
export const detectFormat = (input: string): InputFormat => {
  if (!input || input.trim().length === 0) {
    return 'unknown'
  }

  const trimmed = input.trim()

  // JSON 형식 감지 (객체 또는 배열로 시작)
  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    try {
      JSON.parse(trimmed)
      return 'json'
    } catch {
      // JSON 파싱 실패 시 YAML로 처리
    }
  }

  return 'yaml'
}

/**
 * YAML을 JSON으로 변환합니다
 *
 * @param input - 변환할 YAML 문자열
 * @returns 변환된 JSON 결과
 */
export const yamlToJson = (input: string): ConvertResult => {
  if (!input || input.trim().length === 0) {
    return { output: '' }
  }

  try {
    const parsed = yaml.load(input)
    const json = JSON.stringify(parsed, null, 2)
    return { output: json }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error)
    return { output: '', error: `YAML 파싱 실패: ${errorMessage}` }
  }
}

/**
 * JSON을 YAML로 변환합니다
 *
 * @param input - 변환할 JSON 문자열
 * @returns 변환된 YAML 결과
 */
export const jsonToYaml = (input: string): ConvertResult => {
  if (!input || input.trim().length === 0) {
    return { output: '' }
  }

  try {
    const parsed = JSON.parse(input)
    const yamlOutput = yaml.dump(parsed, {
      indent: 2,
      lineWidth: -1,
    })
    return { output: yamlOutput }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error)
    return { output: '', error: `JSON 파싱 실패: ${errorMessage}` }
  }
}
