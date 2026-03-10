/**
 * RED Phase: clipboard 유틸리티 단위 테스트
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { copyToClipboard } from '@/lib/utils/clipboard'

describe('copyToClipboard', () => {
  beforeEach(() => {
    // navigator.clipboard mock 설정
    const mockWriteText = vi.fn()
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: mockWriteText },
      writable: true,
    })
  })

  it('텍스트를 클립보드에 복사한다', async () => {
    const mockWriteText = vi.fn().mockResolvedValue(undefined)
    navigator.clipboard.writeText = mockWriteText

    await copyToClipboard('hello world')

    expect(mockWriteText).toHaveBeenCalledWith('hello world')
  })

  it('클립보드 복사 실패 시 에러를 throw한다', async () => {
    const mockWriteText = vi.fn().mockRejectedValue(new Error('Permission denied'))
    navigator.clipboard.writeText = mockWriteText

    await expect(copyToClipboard('test')).rejects.toThrow('Permission denied')
  })

  it('빈 문자열도 복사할 수 있다', async () => {
    const mockWriteText = vi.fn().mockResolvedValue(undefined)
    navigator.clipboard.writeText = mockWriteText

    await copyToClipboard('')

    expect(mockWriteText).toHaveBeenCalledWith('')
  })
})
