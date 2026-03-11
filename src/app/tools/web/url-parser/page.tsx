'use client'

/**
 * URL 파서/빌더 도구 페이지
 *
 * @MX:NOTE - URL 파싱 및 빌딩, 각 구성 요소 편집, 300ms 디바운스 적용
 */
import { useState } from 'react'
import { toast } from 'sonner'
import ToolLayout from '@/components/tools/ToolLayout'
import { parseURL, buildURL, type URLComponents } from '@/lib/tools/url-parser'
import { copyToClipboard } from '@/lib/utils/clipboard'
import { useDebounce } from '@/hooks/useDebounce'
import { useToolHistory } from '@/hooks/useToolHistory'

export default function URLParserPage() {
  const [urlInput, setUrlInput] = useState('https://example.com:8080/path?query=value#hash')
  const [components, setComponents] = useState<URLComponents>({
    protocol: '',
    hostname: '',
    port: '',
    pathname: '',
    search: '',
    hash: '',
    searchParams: {},
  })

  // 사용 기록 저장 훅
  useToolHistory('url-parser')

  // 300ms 디바운스로 실시간 처리
  const debouncedUrlInput = useDebounce(urlInput, 300)

  // URL 파싱
  const parsedComponents = parseURL(debouncedUrlInput)

  // 구성 요소 변경 핸들러
  const handleComponentChange = (key: keyof URLComponents, value: string) => {
    setComponents((prev) => ({
      ...prev,
      [key]: value,
    }))
  }

  // URL 빌드
  const builtUrl = buildURL(components)

  // 복사 핸들러
  const handleCopy = async (value: string, label: string) => {
    if (!value) return
    try {
      await copyToClipboard(value)
      toast.success(`${label}가 클립보드에 복사되었습니다`)
    } catch {
      toast.error('복사에 실패했습니다')
    }
  }

  // 파싱 결과 사용 핸들러
  const handleUseParsedComponents = () => {
    setComponents(parsedComponents)
    toast.success('파싱된 구성 요소를 사용했습니다')
  }

  return (
    <ToolLayout
      title="URL 파서/빌더"
      description="URL을 분해하고 편집하여 재조립합니다"
      toolSlug="url-parser"
    >
      <div className="space-y-6">
        {/* URL 파싱 섹션 */}
        <div>
          <h3 className="mb-3 text-sm font-medium text-gray-700 dark:text-gray-300">
            URL 파싱
          </h3>
          <div className="space-y-3">
            <div className="flex gap-2">
              <input
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="URL을 입력하세요"
                aria-label="URL 입력"
                className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              />
              <button
                onClick={handleUseParsedComponents}
                className="rounded border border-gray-300 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
              >
                파싱 사용
              </button>
            </div>
            {parsedComponents.hostname && (
              <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-gray-700 dark:bg-gray-900">
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Protocol:</span>{' '}
                    <span className="font-mono">{parsedComponents.protocol}</span>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Hostname:</span>{' '}
                    <span className="font-mono">{parsedComponents.hostname}</span>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Port:</span>{' '}
                    <span className="font-mono">{parsedComponents.port || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Pathname:</span>{' '}
                    <span className="font-mono">{parsedComponents.pathname}</span>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Search:</span>{' '}
                    <span className="font-mono">{parsedComponents.search || '-'}</span>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Hash:</span>{' '}
                    <span className="font-mono">{parsedComponents.hash || '-'}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* URL 빌드 섹션 */}
        <div>
          <h3 className="mb-3 text-sm font-medium text-gray-700 dark:text-gray-300">
            URL 빌드
          </h3>
          <div className="space-y-3">
            {/* Protocol */}
            <div>
              <label className="mb-1 block text-xs text-gray-600 dark:text-gray-400">
                Protocol:
              </label>
              <input
                type="text"
                value={components.protocol}
                onChange={(e) => handleComponentChange('protocol', e.target.value)}
                placeholder="https:"
                aria-label="Protocol 입력"
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              />
            </div>

            {/* Hostname */}
            <div>
              <label className="mb-1 block text-xs text-gray-600 dark:text-gray-400">
                Hostname:
              </label>
              <input
                type="text"
                value={components.hostname}
                onChange={(e) => handleComponentChange('hostname', e.target.value)}
                placeholder="example.com"
                aria-label="Hostname 입력"
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              />
            </div>

            {/* Port */}
            <div>
              <label className="mb-1 block text-xs text-gray-600 dark:text-gray-400">
                Port (선택):
              </label>
              <input
                type="text"
                value={components.port}
                onChange={(e) => handleComponentChange('port', e.target.value)}
                placeholder="8080"
                aria-label="Port 입력"
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              />
            </div>

            {/* Pathname */}
            <div>
              <label className="mb-1 block text-xs text-gray-600 dark:text-gray-400">
                Pathname:
              </label>
              <input
                type="text"
                value={components.pathname}
                onChange={(e) => handleComponentChange('pathname', e.target.value)}
                placeholder="/path/to/resource"
                aria-label="Pathname 입력"
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              />
            </div>

            {/* Search */}
            <div>
              <label className="mb-1 block text-xs text-gray-600 dark:text-gray-400">
                Query String (?key=value):
              </label>
              <input
                type="text"
                value={components.search}
                onChange={(e) => handleComponentChange('search', e.target.value)}
                placeholder="?query=value"
                aria-label="Query String 입력"
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              />
            </div>

            {/* Hash */}
            <div>
              <label className="mb-1 block text-xs text-gray-600 dark:text-gray-400">
                Hash (#fragment):
              </label>
              <input
                type="text"
                value={components.hash}
                onChange={(e) => handleComponentChange('hash', e.target.value)}
                placeholder="#section"
                aria-label="Hash 입력"
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
              />
            </div>

            {/* 빌드된 URL 결과 */}
            {builtUrl && (
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    빌드된 URL
                  </span>
                  <button
                    onClick={() => handleCopy(builtUrl, 'URL')}
                    className="rounded border border-gray-300 px-2 py-1 text-xs text-gray-600 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
                  >
                    복사
                  </button>
                </div>
                <pre className="overflow-auto break-all rounded-lg border border-gray-200 bg-gray-50 p-3 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
                  {builtUrl}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </ToolLayout>
  )
}
