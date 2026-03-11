/**
 * useToolHistory hook
 * Debounced tool usage history saver
 *
 * SPEC: SPEC-TOOLS-001 Phase 3.3 Task 1
 *
 * @MX:NOTE - 1초 디바운스로 과도한 저장 방지, 로그인 시에만 저장
 */
'use client'

import { useCallback, useRef } from 'react'
import { useSession } from 'next-auth/react'
import { saveHistory } from '@/lib/actions/history'

type InputData = Record<string, unknown>

interface UseToolHistoryOptions {
  debounceMs?: number
}

/**
 * 툴 사용 기록을 저장하는 훅
 * 로그인 사용자만 저장하고 디바운스 처리로 과도한 저장 방지
 */
export function useToolHistory(
  toolSlug: string,
  options: UseToolHistoryOptions = {}
) {
  const { data: session, status } = useSession()
  const { debounceMs = 1000 } = options
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  /**
   * 툴 사용 기록 저장 (디바운스 처리)
   * @param inputData - 선택적 입력 데이터 메타데이터
   */
  const saveUsage = useCallback(
    (inputData?: InputData) => {
      // 로그인하지 않은 경우 또는 세션이 로딩 중인 경우 저장하지 않음
      const userId = session?.user?.id
      if (status !== 'authenticated' || !userId) {
        return
      }

      // 기존 타이머 취소
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }

      // 새 타이머 설정
      timeoutRef.current = setTimeout(() => {
        saveHistory(userId, toolSlug, inputData).catch((error) => {
          console.error('Failed to save tool history:', error)
        })
      }, debounceMs)
    },
    [status, session?.user?.id, toolSlug, debounceMs]
  )

  return { saveUsage }
}
