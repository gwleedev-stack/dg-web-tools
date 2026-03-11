/**
 * 코드 Diff 비교 도구
 *
 * @MX:NOTE - diff 라이브러리 사용하여 두 텍스트 비교
 * @MX:ANCHOR - REQ-TOOL-002: Diff 비교 기능 제공
 * @MX:REASON - 코드 리뷰 및 변경사항 추적 필요
 */

import { diffLines } from 'diff'

export interface DiffPart {
  value: string
  added?: boolean
  removed?: boolean
}

export interface DiffResult {
  parts: DiffPart[]
}

export interface DiffStats {
  added: number
  removed: number
}

/**
 * 두 텍스트의 차이를 계산합니다
 *
 * @param a - 원본 텍스트
 * @param b - 변경된 텍스트
 * @returns Diff 결과
 */
export const computeDiff = (a: string, b: string): DiffResult => {
  // 빈 입력 처리
  if (!a && !b) {
    return { parts: [] }
  }

  // diff 라이브러리로 차이 계산
  const changes = diffLines(a, b)

  // DiffPart 배열로 변환
  const parts: DiffPart[] = changes.map((change) => {
    if (change.added) {
      return { value: change.value, added: true }
    } else if (change.removed) {
      return { value: change.value, removed: true }
    } else {
      return { value: change.value }
    }
  })

  return { parts }
}

/**
 * Diff 파트에서 통계를 계산합니다
 *
 * @param parts - Diff 파트 배열
 * @returns 통계 정보
 */
export const getDiffStats = (parts: DiffPart[]): DiffStats => {
  const added = parts.filter((p) => p.added).length
  const removed = parts.filter((p) => p.removed).length

  return { added, removed }
}
