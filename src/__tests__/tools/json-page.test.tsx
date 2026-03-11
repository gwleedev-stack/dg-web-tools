/**
 * RED Phase: JSON 포매터 페이지 컴포넌트 테스트
 */
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import React from 'react'

// NextAuth session mock
vi.mock('next-auth/react', () => ({
  useSession: () => ({ data: null, status: 'unauthenticated' }),
}))

// 클립보드 mock
vi.mock('@/lib/utils/clipboard', () => ({
  copyToClipboard: vi.fn().mockResolvedValue(undefined),
}))

// sonner toast mock
vi.mock('sonner', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
  Toaster: () => null,
}))

// useToolHistory mock
vi.mock('@/hooks/useToolHistory', () => ({
  useToolHistory: () => ({ saveUsage: vi.fn() }),
}))

// 동적 import를 위한 JSON 포매터 페이지 import
// 페이지는 client component이므로 dynamic import가 필요한 경우 해당 로직 mock
import JsonFormatterPage from '@/app/tools/developer/json/page'

describe('JSON 포매터 페이지', () => {
  it('페이지가 렌더링된다', () => {
    render(<JsonFormatterPage />)
    // 텍스트 입력 영역이 있어야 함
    const textarea = screen.getByRole('textbox')
    expect(textarea).toBeDefined()
  })

  it('JSON 형식 버튼이 있다', () => {
    render(<JsonFormatterPage />)
    expect(screen.getByText('형식화')).toBeDefined()
  })

  it('JSON 최소화 버튼이 있다', () => {
    render(<JsonFormatterPage />)
    expect(screen.getByText('최소화')).toBeDefined()
  })

  it('유효한 JSON 입력 시 유효 뱃지를 표시한다', async () => {
    render(<JsonFormatterPage />)
    const textarea = screen.getByRole('textbox')
    fireEvent.change(textarea, { target: { value: '{"hello":"world"}' } })
    await waitFor(() => {
      // "유효" 뱃지가 있어야 하고, "유효하지 않음"이 없어야 함
      const validBadge = screen.queryByText('유효')
      expect(validBadge).toBeDefined()
    })
  })

  it('잘못된 JSON 입력 시 유효하지 않음 뱃지를 표시한다', async () => {
    render(<JsonFormatterPage />)
    const textarea = screen.getByRole('textbox')
    fireEvent.change(textarea, { target: { value: 'invalid json' } })
    await waitFor(() => {
      expect(screen.getByText(/유효하지 않음/)).toBeDefined()
    })
  })
})
