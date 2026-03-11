/**
 * useRecentTools hook
 * localStorage 기반 최근 본 도구 목록 관리
 *
 * @MX:NOTE - 로그인 여부와 관계없이 클라이언트 측에서 동작
 */
'use client'

import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'dg-recent-tools'

/**
 * localStorage에서 최근 본 도구 슬러그 목록을 읽어 반환
 */
function readFromStorage(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed as string[]
  } catch {
    return []
  }
}

/**
 * localStorage에 최근 본 도구 슬러그 목록을 저장
 */
function writeToStorage(slugs: string[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(slugs))
}

/**
 * 최근 본 도구를 localStorage로 관리하는 훅
 * @param maxItems - 최대 저장 개수 (기본값: 6)
 */
export function useRecentTools(maxItems = 6) {
  const [recentTools, setRecentTools] = useState<string[]>([])

  // 마운트 시 localStorage에서 불러오기
  useEffect(() => {
    setRecentTools(readFromStorage())
  }, [])

  /**
   * 최근 본 도구에 슬러그 추가
   * 중복이면 맨 앞으로 이동, 초과 시 가장 오래된 항목 제거
   */
  const addRecentTool = useCallback(
    (slug: string) => {
      setRecentTools((prev) => {
        // 중복 제거 후 맨 앞에 추가
        const filtered = prev.filter((s) => s !== slug)
        const updated = [slug, ...filtered].slice(0, maxItems)
        writeToStorage(updated)
        return updated
      })
    },
    [maxItems]
  )

  /**
   * 최근 본 도구 목록 초기화
   */
  const clearRecentTools = useCallback(() => {
    writeToStorage([])
    setRecentTools([])
  }, [])

  return { recentTools, addRecentTool, clearRecentTools }
}
