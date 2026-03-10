/**
 * 클립보드 유틸리티 함수
 *
 * @MX:NOTE - navigator.clipboard API 사용, HTTPS 또는 localhost에서만 동작
 */

/**
 * 텍스트를 클립보드에 복사한다
 *
 * @param text - 복사할 텍스트
 * @throws 클립보드 접근 실패 시 에러 throw
 */
export async function copyToClipboard(text: string): Promise<void> {
  await navigator.clipboard.writeText(text)
}
