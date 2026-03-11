/**
 * YAML-JSON Converter - 순수 함수 단위 테스트
 */
import { describe, it, expect } from 'vitest'
import {
  yamlToJson,
  jsonToYaml,
  detectFormat,
} from '@/lib/tools/yaml-json'

describe('detectFormat', () => {
  it('JSON 객체를 감지한다', () => {
    expect(detectFormat('{"key": "value"}')).toBe('json')
  })

  it('JSON 배열을 감지한다', () => {
    expect(detectFormat('[1, 2, 3]')).toBe('json')
  })

  it('YAML을 감지한다', () => {
    expect(detectFormat('key: value\nname: test')).toBe('yaml')
  })

  it('빈 문자열은 unknown을 반환한다', () => {
    expect(detectFormat('')).toBe('unknown')
  })
})

describe('yamlToJson', () => {
  it('기본 YAML을 JSON으로 변환한다', () => {
    const input = 'name: John\nage: 30'
    const result = yamlToJson(input)
    expect(result.error).toBeUndefined()
    const parsed = JSON.parse(result.output)
    expect(parsed.name).toBe('John')
    expect(parsed.age).toBe(30)
  })

  it('중첩된 YAML을 JSON으로 변환한다', () => {
    const input = `person:\n  name: Alice\n  address:\n    city: Seoul`
    const result = yamlToJson(input)
    expect(result.error).toBeUndefined()
    const parsed = JSON.parse(result.output)
    expect(parsed.person.name).toBe('Alice')
    expect(parsed.person.address.city).toBe('Seoul')
  })

  it('YAML 배열을 JSON으로 변환한다', () => {
    const input = '- 1\n- 2\n- 3'
    const result = yamlToJson(input)
    expect(result.error).toBeUndefined()
    const parsed = JSON.parse(result.output)
    expect(parsed).toEqual([1, 2, 3])
  })

  it('빈 입력에 빈 결과를 반환한다', () => {
    const result = yamlToJson('')
    expect(result.output).toBe('')
    expect(result.error).toBeUndefined()
  })

  it('유효하지 않은 YAML에 오류를 반환한다', () => {
    const result = yamlToJson('key: [invalid yaml')
    expect(result.error).toBeTruthy()
  })
})

describe('jsonToYaml', () => {
  it('기본 JSON을 YAML로 변환한다', () => {
    const input = '{"name": "John", "age": 30}'
    const result = jsonToYaml(input)
    expect(result.error).toBeUndefined()
    expect(result.output).toContain('name: John')
    expect(result.output).toContain('age: 30')
  })

  it('중첩된 JSON을 YAML로 변환한다', () => {
    const input = '{"person": {"name": "Alice", "city": "Seoul"}}'
    const result = jsonToYaml(input)
    expect(result.error).toBeUndefined()
    expect(result.output).toContain('person:')
    expect(result.output).toContain('name: Alice')
  })

  it('JSON 배열을 YAML로 변환한다', () => {
    const input = '[1, 2, 3]'
    const result = jsonToYaml(input)
    expect(result.error).toBeUndefined()
    expect(result.output).toContain('- 1')
  })

  it('빈 입력에 빈 결과를 반환한다', () => {
    const result = jsonToYaml('')
    expect(result.output).toBe('')
    expect(result.error).toBeUndefined()
  })

  it('유효하지 않은 JSON에 오류를 반환한다', () => {
    const result = jsonToYaml('{invalid json}')
    expect(result.error).toBeTruthy()
  })
})
