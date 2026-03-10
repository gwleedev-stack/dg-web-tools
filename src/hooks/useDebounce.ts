/**
 * useDebounce 훅 - 값 변경을 지연 처리
 *
 * @MX:NOTE - 입력 필드의 실시간 처리 (API 호출, 무거운 연산) 시 사용
 */
import { useState, useEffect } from 'react'

/**
 * 값 변경을 지정된 delay 후에 반영하는 훅
 *
 * @param value - 디바운스할 값
 * @param delay - 지연 시간 (밀리초)
 * @returns 디바운스된 값
 */
export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    // delay 후 값 업데이트
    const timer = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    // 값이 변경되면 이전 타이머 취소
    return () => {
      clearTimeout(timer)
    }
  }, [value, delay])

  return debouncedValue
}
