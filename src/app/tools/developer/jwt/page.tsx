'use client'

/**
 * JWT 디코더 도구 페이지
 *
 * @MX:NOTE - JWT 토큰 디코딩, 헤더/페이로드/서명 섹션별 표시
 * @MX:NOTE - 서명 검증 없음 (클라이언트 사이드 디코딩만 가능)
 */
import { useState } from 'react'
import { toast } from 'sonner'
import ToolLayout from '@/components/tools/ToolLayout'
import { decodeJwt, getExpirationStatus } from '@/lib/tools/jwt'
import { copyToClipboard } from '@/lib/utils/clipboard'
import { useDebounce } from '@/hooks/useDebounce'
import { useToolHistory } from '@/hooks/useToolHistory'

export default function JwtPage() {
  const [token, setToken] = useState('')

  // 사용 기록 저장 훅
  useToolHistory('jwt')

  // 300ms 디바운스로 실시간 처리
  const debouncedToken = useDebounce(token, 300)

  // JWT 디코딩
  const decoded = debouncedToken ? decodeJwt(debouncedToken) : null

  // 만료 상태
  const expStatus = decoded && !decoded.error
    ? getExpirationStatus(decoded.payload?.exp as number | undefined)
    : null

  // 섹션 복사 핸들러
  const handleCopySection = async (data: Record<string, unknown>) => {
    try {
      await copyToClipboard(JSON.stringify(data, null, 2))
      toast.success('클립보드에 복사되었습니다')
    } catch {
      toast.error('복사에 실패했습니다')
    }
  }

  // 만료 시간 포맷
  const formatDate = (timestamp: number): string => {
    return new Date(timestamp * 1000).toLocaleString('ko-KR')
  }

  return (
    <ToolLayout
      title="JWT 디코더"
      description="JWT 토큰을 디코딩하고 분석합니다"
      toolSlug="jwt"
    >
      <div className="space-y-4">
        {/* 토큰 입력 */}
        <div>
          <label
            htmlFor="jwt-input"
            className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300"
          >
            JWT 토큰
          </label>
          <textarea
            id="jwt-input"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="JWT 토큰을 붙여넣으세요"
            aria-label="JWT 토큰 입력"
            className="w-full rounded-lg border border-gray-300 bg-white p-3 font-mono text-sm dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            rows={4}
          />
        </div>

        {/* 오류 표시 */}
        {decoded?.error && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400">
            {decoded.error}
          </div>
        )}

        {/* 디코딩 결과 */}
        {decoded && !decoded.error && (
          <div className="space-y-4">
            {/* 만료 상태 */}
            {expStatus && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600 dark:text-gray-400">상태:</span>
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                    expStatus === 'valid'
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                      : expStatus === 'expired'
                        ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                        : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                  }`}
                >
                  {expStatus === 'valid' ? '유효' : expStatus === 'expired' ? '만료됨' : '만료 없음'}
                </span>
                {typeof decoded.payload?.exp === 'number' && (
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    만료: {formatDate(decoded.payload.exp)}
                  </span>
                )}
                {typeof decoded.payload?.iat === 'number' && (
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    발급: {formatDate(decoded.payload.iat)}
                  </span>
                )}
              </div>
            )}

            {/* 헤더 섹션 - 파란색 */}
            <div className="rounded-lg border border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-900/20">
              <div className="flex items-center justify-between px-3 py-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-blue-700 dark:text-blue-400">
                  헤더
                </span>
                <button
                  onClick={() => handleCopySection(decoded.header)}
                  className="text-xs text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-200"
                >
                  복사
                </button>
              </div>
              <pre className="overflow-auto px-3 pb-3 font-mono text-sm text-blue-900 dark:text-blue-200">
                {JSON.stringify(decoded.header, null, 2)}
              </pre>
            </div>

            {/* 페이로드 섹션 - 초록색 */}
            <div className="rounded-lg border border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-900/20">
              <div className="flex items-center justify-between px-3 py-2">
                <span className="text-xs font-semibold uppercase tracking-wide text-green-700 dark:text-green-400">
                  페이로드
                </span>
                <button
                  onClick={() => handleCopySection(decoded.payload)}
                  className="text-xs text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-200"
                >
                  복사
                </button>
              </div>
              <pre className="overflow-auto px-3 pb-3 font-mono text-sm text-green-900 dark:text-green-200">
                {JSON.stringify(decoded.payload, null, 2)}
              </pre>
            </div>

            {/* 서명 섹션 - 주황색 */}
            {decoded.signature && (
              <div className="rounded-lg border border-orange-200 bg-orange-50 dark:border-orange-800 dark:bg-orange-900/20">
                <div className="flex items-center justify-between px-3 py-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-orange-700 dark:text-orange-400">
                    서명
                  </span>
                  <button
                    onClick={() => copyToClipboard(decoded.signature!).then(() => toast.success('복사되었습니다')).catch(() => toast.error('복사 실패'))}
                    className="text-xs text-orange-600 hover:text-orange-800 dark:text-orange-400 dark:hover:text-orange-200"
                  >
                    복사
                  </button>
                </div>
                <pre className="overflow-auto px-3 pb-3 font-mono text-sm text-orange-900 break-all dark:text-orange-200">
                  {decoded.signature}
                </pre>
              </div>
            )}
          </div>
        )}
      </div>
    </ToolLayout>
  )
}
