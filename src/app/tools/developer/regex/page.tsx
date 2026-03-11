'use client'

/**
 * RegEx 테스터 도구 페이지
 *
 * @MX:NOTE - 정규식 실시간 테스트, 매칭 하이라이트, 캡처 그룹 표시
 */
import { useState } from 'react'
import { toast } from 'sonner'
import ToolLayout from '@/components/tools/ToolLayout'
import { validateRegex, extractMatches, extractCaptureGroups } from '@/lib/tools/regex'
import { copyToClipboard } from '@/lib/utils/clipboard'
import { useDebounce } from '@/hooks/useDebounce'
import { useToolHistory } from '@/hooks/useToolHistory'

export default function RegexPage() {
  const [pattern, setPattern] = useState('')
  const [flagG, setFlagG] = useState(true)
  const [flagI, setFlagI] = useState(false)
  const [flagM, setFlagM] = useState(false)
  const [flagS, setFlagS] = useState(false)
  const [testText, setTestText] = useState('')

  // 사용 기록 저장 훅
  useToolHistory('regex')

  // 300ms 디바운스로 실시간 처리
  const debouncedPattern = useDebounce(pattern, 300)
  const debouncedText = useDebounce(testText, 300)

  // 플래그 문자열 조합
  const flags = [
    flagG ? 'g' : '',
    flagI ? 'i' : '',
    flagM ? 'm' : '',
    flagS ? 's' : '',
  ].join('')

  // 유효성 검증
  const validation = debouncedPattern ? validateRegex(debouncedPattern, flags) : null

  // 매칭 결과
  const matchResult =
    validation?.valid && debouncedText
      ? extractMatches(debouncedPattern, flags, debouncedText)
      : null

  // 캡처 그룹
  const captureResult =
    validation?.valid && debouncedText
      ? extractCaptureGroups(debouncedPattern, flags, debouncedText)
      : null

  // 하이라이트된 텍스트 생성
  const getHighlightedText = () => {
    if (!validation?.valid || !debouncedPattern || !debouncedText) {
      return [{ text: debouncedText, highlighted: false }]
    }

    try {
      const regex = new RegExp(debouncedPattern, flagG ? flags : flags.replace('g', '') + 'g')
      const parts: { text: string; highlighted: boolean }[] = []
      let lastIndex = 0

      for (const match of debouncedText.matchAll(regex)) {
        if (match.index === undefined) continue
        if (match.index > lastIndex) {
          parts.push({ text: debouncedText.slice(lastIndex, match.index), highlighted: false })
        }
        parts.push({ text: match[0], highlighted: true })
        lastIndex = match.index + match[0].length
      }

      if (lastIndex < debouncedText.length) {
        parts.push({ text: debouncedText.slice(lastIndex), highlighted: false })
      }

      return parts.length > 0 ? parts : [{ text: debouncedText, highlighted: false }]
    } catch {
      return [{ text: debouncedText, highlighted: false }]
    }
  }

  const highlightedParts = getHighlightedText()

  // 복사 핸들러
  const handleCopyMatches = async () => {
    if (!matchResult?.matches.length) return
    try {
      await copyToClipboard(matchResult.matches.join('\n'))
      toast.success('클립보드에 복사되었습니다')
    } catch {
      toast.error('복사에 실패했습니다')
    }
  }

  return (
    <ToolLayout
      title="RegEx 테스터"
      description="정규 표현식을 실시간으로 테스트합니다"
      toolSlug="regex"
    >
      <div className="space-y-4">
        {/* 패턴 입력 */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label
              htmlFor="regex-pattern"
              className="text-sm font-medium text-gray-700 dark:text-gray-300"
            >
              정규식 패턴
            </label>
            {/* 유효성 표시 */}
            {validation && (
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  validation.valid
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    : 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                }`}
              >
                {validation.valid ? '유효' : '유효하지 않음'}
              </span>
            )}
          </div>
          <div className="flex gap-2">
            <span className="flex items-center rounded-l-lg border border-r-0 border-gray-300 bg-gray-100 px-3 text-gray-500 dark:border-gray-700 dark:bg-gray-800">
              /
            </span>
            <input
              id="regex-pattern"
              type="text"
              value={pattern}
              onChange={(e) => setPattern(e.target.value)}
              placeholder="정규식을 입력하세요"
              aria-label="정규식 패턴"
              className="flex-1 border border-gray-300 bg-white p-2 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            />
            <span className="flex items-center rounded-r-lg border border-l-0 border-gray-300 bg-gray-100 px-3 font-mono text-gray-500 dark:border-gray-700 dark:bg-gray-800">
              /{flags}
            </span>
          </div>
        </div>

        {/* 플래그 체크박스 */}
        <div className="flex flex-wrap gap-4">
          {[
            { flag: 'g', label: 'g (전역)', value: flagG, setter: setFlagG },
            { flag: 'i', label: 'i (대소문자 무시)', value: flagI, setter: setFlagI },
            { flag: 'm', label: 'm (다중 라인)', value: flagM, setter: setFlagM },
            { flag: 's', label: 's (단일 라인)', value: flagS, setter: setFlagS },
          ].map(({ flag, label, value, setter }) => (
            <label key={flag} className="flex items-center gap-1.5 text-sm text-gray-700 dark:text-gray-300">
              <input
                type="checkbox"
                checked={value}
                onChange={(e) => setter(e.target.checked)}
                aria-label={`플래그 ${label}`}
              />
              <code className="text-xs">{label}</code>
            </label>
          ))}
        </div>

        {/* 테스트 텍스트 */}
        <div>
          <label
            htmlFor="regex-test"
            className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            테스트 텍스트
          </label>
          <textarea
            id="regex-test"
            value={testText}
            onChange={(e) => setTestText(e.target.value)}
            placeholder="테스트할 텍스트를 입력하세요"
            aria-label="정규식 테스트 텍스트"
            className="w-full rounded-lg border border-gray-300 bg-white p-3 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            rows={6}
          />
        </div>

        {/* 매칭 결과 */}
        {matchResult && (
          <div>
            <div className="mb-2 flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {matchResult.count}개 매칭
              </span>
              {matchResult.count > 0 && (
                <button
                  onClick={handleCopyMatches}
                  className="rounded border border-gray-300 px-2 py-1 text-xs text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
                >
                  복사
                </button>
              )}
            </div>

            {/* 하이라이트된 텍스트 */}
            {testText && (
              <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
                {highlightedParts.map((part, i) =>
                  part.highlighted ? (
                    <mark
                      key={i}
                      className="rounded bg-yellow-200 px-0.5 dark:bg-yellow-700"
                    >
                      {part.text}
                    </mark>
                  ) : (
                    <span key={i}>{part.text}</span>
                  )
                )}
              </div>
            )}
          </div>
        )}

        {/* 캡처 그룹 */}
        {captureResult && captureResult.groups.length > 0 && (
          <div>
            <h3 className="mb-2 text-sm font-medium text-gray-700 dark:text-gray-300">
              캡처 그룹
            </h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="py-1 text-left text-gray-600 dark:text-gray-400">그룹</th>
                  <th className="py-1 text-left text-gray-600 dark:text-gray-400">값</th>
                </tr>
              </thead>
              <tbody>
                {captureResult.groups.map((group, index) => (
                  <tr key={index} className="border-b border-gray-100 dark:border-gray-800">
                    <td className="py-1 font-mono text-gray-500 dark:text-gray-400">
                      ${index + 1}
                    </td>
                    <td className="py-1 font-mono">{group.join(', ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </ToolLayout>
  )
}
