/**
 * 도구 입력 데이터 검증 스키마
 *
 * @MX:NOTE - JSONB 필드에 저장되는 도구 입력 데이터의 크기 검증
 */
import { z } from 'zod'

/**
 * 도구 입력 데이터 검증
 *
 * @MX:WARN - 대용량 데이터 처리 시 성능 영향 주의 필요
 */
export const toolInputDataSchema = z.object({
  // 도구 슬러그
  toolSlug: z.string().min(1).max(50),
  // 사용자 입력 데이터 (JSONB에 저장)
  data: z.any().optional(),
  // 타임스탬프
  timestamp: z.string().datetime().optional(),
})

/**
 * 도구 이력 데이터 검증
 */
export const toolHistoryInputSchema = z.object({
  toolSlug: z.string().min(1).max(50, '도구 슬러그는 50자 이하여야 합니다'),
  inputData: z.any().optional(),
})

/**
 * 즐겨찾기 데이터 검증
 */
export const favoriteInputSchema = z.object({
  toolSlug: z.string().min(1).max(50, '도구 슬러그는 50자 이하여야 합니다'),
})

/**
 * 게시글 카테고리 검증
 */
export const postCategorySchema = z.enum(
  ['free', 'question', 'share', 'bug', 'feature'],
  { message: '유효하지 않은 카테고리입니다' }
)

/**
 * 게시글 입력 데이터 검증
 */
export const postInputSchema = z.object({
  category: postCategorySchema,
  title: z.string().min(1, '제목은 필수입니다').max(200, '제목은 200자 이하여야 합니다'),
  content: z.string().min(1, '내용은 필수입니다'),
})

/**
 * 댓글 입력 데이터 검증
 */
export const commentInputSchema = z.object({
  postId: z.string().uuid('유효하지 않은 포스트 ID입니다'),
  content: z.string().min(1, '내용은 필수입니다').max(2000, '댓글은 2000자 이하여야 합니다'),
})

// 타입 추론
export type ToolInputData = z.infer<typeof toolInputDataSchema>
export type ToolHistoryInput = z.infer<typeof toolHistoryInputSchema>
export type FavoriteInput = z.infer<typeof favoriteInputSchema>
export type PostCategory = z.infer<typeof postCategorySchema>
export type PostInput = z.infer<typeof postInputSchema>
export type CommentInput = z.infer<typeof commentInputSchema>
