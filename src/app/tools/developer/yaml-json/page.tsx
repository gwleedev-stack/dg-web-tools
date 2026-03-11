'use client'

/**
 * YAML ↔ JSON 변환 도구 페이지
 *
 * @MX:NOTE - 클라이언트 사이드 YAML/JSON 변환, 자동 형식 감지 지원
 */
import { useState, useCallback } from 'react'
import { toast } from 'sonner'
import ToolLayout from '@/components/tools/ToolLayout'
import { yamlToJson, jsonToYaml, detectFormat } from '@/lib/tools/yaml-json'
import { copyToClipboard } from '@/lib/utils/clipboard'

type ConvertMode = 'yaml-to-json' | 'json-to-yaml' | 'auto'

export default function YamlJsonPage() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [mode, setMode] = useState<ConvertMode>('auto')

  const handleConvert = useCallback(() => {
    if (!input.trim()) return

    let result: { output: string; error?: string }

    if (mode === 'auto') {
      const detected = detectFormat(input)
      if (detected === 'json') {
        result = jsonToYaml(input)
      } else if (detected === 'yaml') {
        result = yamlToJson(input)
      } else {
        toast.error('형식을 감지할 수 없습니다. 변환 방향을 직접 선택해주세요.')
        return
      }
    } else if (mode === 'yaml-to-json') {
      result = yamlToJson(input)
    } else {
      result = jsonToYaml(input)
    }

    if (result.error) {
      toast.error(result.error)
      return
    }
    setOutput(result.output)
  }, [input, mode])

  const handleCopy = useCallback(async () => {
    if (!output) return
    try {
      await copyToClipboard(output)
      toast.success('클립보드에 복사되었습니다')
    } catch {
      toast.error('복사에 실패했습니다')
    }
  }, [output])

  return (
    <ToolLayout
      title="YAML ↔ JSON 변환"
      description="YAML과 JSON 형식을 서로 변환합니다. 자동 형식 감지를 지원합니다."
      toolSlug="yaml-json-converter"
    >
      <div className="space-y-4">
        {/* 입력 섹션 */}
        <div>
          <label htmlFor="yaml-json-input" className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
            입력
          </label>
          <textarea
            id="yaml-json-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="YAML 또는 JSON을 입력하세요"
            aria-label="YAML 또는 JSON 입력"
            className="w-full rounded-lg border border-gray-300 bg-white p-3 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            rows={10}
          />
        </div>

        {/* 변환 모드 선택 및 버튼 */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <label htmlFor="mode-select" className="text-sm text-gray-600 dark:text-gray-400">
              변환 방향:
            </label>
            <select
              id="mode-select"
              value={mode}
              onChange={(e) => setMode(e.target.value as ConvertMode)}
              className="rounded border border-gray-300 px-2 py-1 text-sm dark:border-gray-700 dark:bg-gray-900"
            >
              <option value="auto">자동 감지</option>
              <option value="yaml-to-json">YAML → JSON</option>
              <option value="json-to-yaml">JSON → YAML</option>
            </select>
          </div>

          <button
            onClick={handleConvert}
            disabled={!input.trim()}
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            변환
          </button>
        </div>

        {/* 출력 섹션 */}
        {output && (
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">결과</span>
              <button
                onClick={handleCopy}
                className="rounded border border-gray-300 px-2 py-1 text-xs text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
              >
                복사
              </button>
            </div>
            <pre className="overflow-auto rounded-lg border border-gray-200 bg-gray-50 p-3 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              {output}
            </pre>
          </div>
        )}
      </div>
    </ToolLayout>
  )
}
