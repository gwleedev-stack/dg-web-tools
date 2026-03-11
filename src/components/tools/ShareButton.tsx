/**
 * ShareButton 컴포넌트
 * 현재 페이지 URL을 클립보드에 복사하는 버튼
 *
 * @MX:NOTE - 'use client' 필수: navigator.clipboard는 클라이언트 전용 API
 */
'use client'

import { useState, useCallback } from 'react'
import { Link2, Check } from 'lucide-react'

export default function ShareButton() {
  const [copied, setCopied] = useState(false)

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // 클립보드 접근 실패 시 무시
    }
  }, [])

  return (
    <button
      type="button"
      onClick={handleCopy}
      title="링크 복사"
      aria-label="링크 복사"
      className="flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-50 hover:text-gray-900 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5 text-green-500" aria-hidden="true" />
          <span>복사됨</span>
        </>
      ) : (
        <>
          <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>공유</span>
        </>
      )}
    </button>
  )
}
