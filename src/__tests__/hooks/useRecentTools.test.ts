/**
 * useRecentTools hook tests
 * localStorage 기반 최근 본 도구 관리
 */
import { renderHook, act } from '@testing-library/react'
import { vi, beforeEach, describe, it, expect } from 'vitest'
import { useRecentTools } from '@/hooks/useRecentTools'

// localStorage mock
const localStorageMock = (() => {
  let store: Record<string, string> = {}
  return {
    getItem: vi.fn((key: string) => store[key] ?? null),
    setItem: vi.fn((key: string, value: string) => {
      store[key] = value
    }),
    removeItem: vi.fn((key: string) => {
      delete store[key]
    }),
    clear: vi.fn(() => {
      store = {}
    }),
  }
})()

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
  writable: true,
})

describe('useRecentTools', () => {
  beforeEach(() => {
    localStorageMock.clear()
    vi.clearAllMocks()
  })

  it('초기에는 빈 배열을 반환한다', () => {
    const { result } = renderHook(() => useRecentTools())
    expect(result.current.recentTools).toEqual([])
  })

  it('addRecentTool 호출 시 슬러그를 추가한다', () => {
    const { result } = renderHook(() => useRecentTools())

    act(() => {
      result.current.addRecentTool('json')
    })

    expect(result.current.recentTools).toEqual(['json'])
  })

  it('같은 슬러그를 중복 추가하면 맨 앞으로 이동한다', () => {
    const { result } = renderHook(() => useRecentTools())

    act(() => {
      result.current.addRecentTool('json')
      result.current.addRecentTool('hash')
      result.current.addRecentTool('json') // 중복
    })

    expect(result.current.recentTools[0]).toBe('json')
    expect(result.current.recentTools).toHaveLength(2)
  })

  it('최대 개수를 초과하면 오래된 항목을 제거한다', () => {
    const maxItems = 3
    const { result } = renderHook(() => useRecentTools(maxItems))

    act(() => {
      result.current.addRecentTool('tool1')
      result.current.addRecentTool('tool2')
      result.current.addRecentTool('tool3')
      result.current.addRecentTool('tool4') // 초과
    })

    expect(result.current.recentTools).toHaveLength(maxItems)
    expect(result.current.recentTools[0]).toBe('tool4')
    expect(result.current.recentTools).not.toContain('tool1')
  })

  it('기본 최대 개수는 6이다', () => {
    const { result } = renderHook(() => useRecentTools())

    act(() => {
      for (let i = 1; i <= 8; i++) {
        result.current.addRecentTool(`tool${i}`)
      }
    })

    expect(result.current.recentTools).toHaveLength(6)
  })

  it('clearRecentTools 호출 시 목록을 비운다', () => {
    const { result } = renderHook(() => useRecentTools())

    act(() => {
      result.current.addRecentTool('json')
      result.current.addRecentTool('hash')
    })

    act(() => {
      result.current.clearRecentTools()
    })

    expect(result.current.recentTools).toEqual([])
  })

  it('localStorage에 데이터를 저장한다', () => {
    const { result } = renderHook(() => useRecentTools())

    act(() => {
      result.current.addRecentTool('json')
    })

    expect(localStorageMock.setItem).toHaveBeenCalledWith(
      'dg-recent-tools',
      JSON.stringify(['json'])
    )
  })

  it('기존 localStorage 데이터를 불러온다', () => {
    localStorageMock.getItem.mockReturnValueOnce(
      JSON.stringify(['hash', 'json'])
    )

    const { result } = renderHook(() => useRecentTools())

    expect(result.current.recentTools).toEqual(['hash', 'json'])
  })

  it('localStorage에 유효하지 않은 JSON이 있으면 빈 배열로 초기화한다', () => {
    localStorageMock.getItem.mockReturnValueOnce('invalid-json')

    const { result } = renderHook(() => useRecentTools())

    expect(result.current.recentTools).toEqual([])
  })
})
