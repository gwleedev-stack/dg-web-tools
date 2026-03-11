/**
 * useToolHistory hook tests
 * SPEC: SPEC-TOOLS-001 Phase 3.3 Task 1
 */
import { renderHook, act } from '@testing-library/react'
import { useToolHistory } from '@/hooks/useToolHistory'

import { useSession } from 'next-auth/react'
import { saveHistory } from '@/lib/actions/history'
import { vi } from 'vitest'

// Mock NextAuth session
vi.mock('next-auth/react', () => ({
  useSession: vi.fn(),
}))

// Mock server action
vi.mock('@/lib/actions/history', () => ({
  saveHistory: vi.fn(),
}))

describe('useToolHistory', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('should not save history when user is not logged in', async () => {
    ;(useSession as ReturnType<typeof vi.fn>).mockReturnValue({ data: null, status: 'unauthenticated' })

    const { result } = renderHook(() => useToolHistory('json'))

    act(() => {
      result.current.saveUsage()
    })

    await act(async () => {
      vi.advanceTimersByTime(1000)
    })

    expect(saveHistory).not.toHaveBeenCalled()
  })

  it('should save history when user is logged in after debounce', async () => {
    const userId = 'user-123'
    ;(useSession as ReturnType<typeof vi.fn>).mockReturnValue({
      data: { user: { id: userId } },
      status: 'authenticated',
    })
    ;(saveHistory as ReturnType<typeof vi.fn>).mockResolvedValue(undefined)

    const { result } = renderHook(() => useToolHistory('json'))

    act(() => {
      result.current.saveUsage()
    })

    // Should not save immediately
    expect(saveHistory).not.toHaveBeenCalled()

    // Should save after debounce
    await act(async () => {
      vi.advanceTimersByTime(1000)
    })

    expect(saveHistory).toHaveBeenCalledWith(userId, 'json', undefined)
  })

  it('should save history with input data when provided', async () => {
    const userId = 'user-123'
    const inputData = { input: 'test data' }
    ;(useSession as ReturnType<typeof vi.fn>).mockReturnValue({
      data: { user: { id: userId } },
      status: 'authenticated',
    })
    ;(saveHistory as ReturnType<typeof vi.fn>).mockResolvedValue(undefined)

    const { result } = renderHook(() => useToolHistory('json'))

    act(() => {
      result.current.saveUsage(inputData)
    })

    await act(async () => {
      vi.advanceTimersByTime(1000)
    })

    expect(saveHistory).toHaveBeenCalledWith(userId, 'json', inputData)
  })

  it('should debounce multiple rapid calls', async () => {
    const userId = 'user-123'
    ;(useSession as ReturnType<typeof vi.fn>).mockReturnValue({
      data: { user: { id: userId } },
      status: 'authenticated',
    })
    ;(saveHistory as ReturnType<typeof vi.fn>).mockResolvedValue(undefined)

    const { result } = renderHook(() => useToolHistory('json'))

    act(() => {
      result.current.saveUsage()
      result.current.saveUsage()
      result.current.saveUsage()
    })

    await act(async () => {
      vi.advanceTimersByTime(1000)
    })

    // Should only be called once
    expect(saveHistory).toHaveBeenCalledTimes(1)
  })

  it('should reset timer on new calls during debounce', async () => {
    const userId = 'user-123'
    ;(useSession as ReturnType<typeof vi.fn>).mockReturnValue({
      data: { user: { id: userId } },
      status: 'authenticated',
    })
    ;(saveHistory as ReturnType<typeof vi.fn>).mockResolvedValue(undefined)

    const { result } = renderHook(() => useToolHistory('json'))

    act(() => {
      result.current.saveUsage()
    })

    // Advance timer partway
    await act(async () => {
      vi.advanceTimersByTime(500)
    })

    expect(saveHistory).not.toHaveBeenCalled()

    // Another call should reset timer
    act(() => {
      result.current.saveUsage()
    })

    await act(async () => {
      vi.advanceTimersByTime(500)
    })

    // Still not saved
    expect(saveHistory).not.toHaveBeenCalled()

    // Full second after second call
    await act(async () => {
      vi.advanceTimersByTime(500)
    })

    expect(saveHistory).toHaveBeenCalledTimes(1)
  })
})
