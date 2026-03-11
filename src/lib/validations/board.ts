/**
 * 게시판 입력 데이터 검증 스키마
 * SPEC: SPEC-TOOLS-001 Phase 4 - Community Board
 */
import { z } from 'zod'

/**
 * 게시글 카테고리 검증
 * 허용 카테고리: suggestion(도구 제안), qa(Q&A), free(자유게시판)
 */
export const postCategorySchema = z.enum(['suggestion', 'qa', 'free'], {
  message: '유효하지 않은 카테고리입니다 (suggestion, qa, free 중 하나)',
})

/**
 * 게시글 생성 검증 스키마
 */
export const createPostSchema = z.object({
  category: postCategorySchema,
  title: z
    .string()
    .min(2, '제목은 2자 이상이어야 합니다')
    .max(100, '제목은 100자 이하여야 합니다'),
  content: z
    .string()
    .min(10, '내용은 10자 이상이어야 합니다')
    .max(10000, '내용은 10000자 이하여야 합니다'),
})

/**
 * 게시글 수정 검증 스키마 (모든 필드 선택적)
 */
export const updatePostSchema = z.object({
  title: z
    .string()
    .min(2, '제목은 2자 이상이어야 합니다')
    .max(100, '제목은 100자 이하여야 합니다')
    .optional(),
  content: z
    .string()
    .min(10, '내용은 10자 이상이어야 합니다')
    .max(10000, '내용은 10000자 이하여야 합니다')
    .optional(),
})

/**
 * 댓글 생성 검증 스키마
 */
export const createCommentSchema = z.object({
  content: z
    .string()
    .min(1, '댓글 내용은 필수입니다')
    .max(1000, '댓글은 1000자 이하여야 합니다'),
})

// 타입 추론
export type PostCategory = z.infer<typeof postCategorySchema>
export type CreatePostInput = z.infer<typeof createPostSchema>
export type UpdatePostInput = z.infer<typeof updatePostSchema>
export type CreateCommentInput = z.infer<typeof createCommentSchema>
