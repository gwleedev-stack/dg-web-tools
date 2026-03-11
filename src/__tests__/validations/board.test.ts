/**
 * Board validation schema tests
 * SPEC: SPEC-TOOLS-001 Phase 4 - Community Board
 */
import { describe, it, expect } from 'vitest'

describe('Board Validation Schemas', () => {
  describe('createPostSchema', () => {
    it('유효한 게시글 데이터를 통과시킨다', async () => {
      const { createPostSchema } = await import('@/lib/validations/board')
      const result = createPostSchema.safeParse({
        category: 'suggestion',
        title: '좋은 도구 제안합니다',
        content: '이런 도구가 있으면 좋겠습니다. 자세한 내용을 적겠습니다.',
      })
      expect(result.success).toBe(true)
    })

    it('카테고리가 suggestion, qa, free 중 하나여야 한다', async () => {
      const { createPostSchema } = await import('@/lib/validations/board')
      const invalid = createPostSchema.safeParse({
        category: 'invalid-category',
        title: '제목',
        content: '내용입니다.',
      })
      expect(invalid.success).toBe(false)
    })

    it('suggestion 카테고리를 허용한다', async () => {
      const { createPostSchema } = await import('@/lib/validations/board')
      const result = createPostSchema.safeParse({
        category: 'suggestion',
        title: '도구 제안',
        content: '새로운 도구를 제안합니다.',
      })
      expect(result.success).toBe(true)
    })

    it('qa 카테고리를 허용한다', async () => {
      const { createPostSchema } = await import('@/lib/validations/board')
      const result = createPostSchema.safeParse({
        category: 'qa',
        title: '질문이 있습니다',
        content: '이렇게 사용하는 방법이 맞나요?',
      })
      expect(result.success).toBe(true)
    })

    it('free 카테고리를 허용한다', async () => {
      const { createPostSchema } = await import('@/lib/validations/board')
      const result = createPostSchema.safeParse({
        category: 'free',
        title: '자유롭게 씁니다',
        content: '자유게시판에 글을 씁니다.',
      })
      expect(result.success).toBe(true)
    })

    it('제목이 2자 미만이면 실패한다', async () => {
      const { createPostSchema } = await import('@/lib/validations/board')
      const result = createPostSchema.safeParse({
        category: 'free',
        title: 'A',
        content: '내용입니다.',
      })
      expect(result.success).toBe(false)
    })

    it('제목이 100자를 초과하면 실패한다', async () => {
      const { createPostSchema } = await import('@/lib/validations/board')
      const result = createPostSchema.safeParse({
        category: 'free',
        title: 'A'.repeat(101),
        content: '내용입니다.',
      })
      expect(result.success).toBe(false)
    })

    it('내용이 10자 미만이면 실패한다', async () => {
      const { createPostSchema } = await import('@/lib/validations/board')
      const result = createPostSchema.safeParse({
        category: 'free',
        title: '정상적인 제목',
        content: '짧음',
      })
      expect(result.success).toBe(false)
    })

    it('내용이 10000자를 초과하면 실패한다', async () => {
      const { createPostSchema } = await import('@/lib/validations/board')
      const result = createPostSchema.safeParse({
        category: 'free',
        title: '정상적인 제목',
        content: 'A'.repeat(10001),
      })
      expect(result.success).toBe(false)
    })

    it('제목이 없으면 실패한다', async () => {
      const { createPostSchema } = await import('@/lib/validations/board')
      const result = createPostSchema.safeParse({
        category: 'free',
        content: '내용입니다.',
      })
      expect(result.success).toBe(false)
    })
  })

  describe('updatePostSchema', () => {
    it('제목만 업데이트 가능하다', async () => {
      const { updatePostSchema } = await import('@/lib/validations/board')
      const result = updatePostSchema.safeParse({
        title: '수정된 제목입니다',
      })
      expect(result.success).toBe(true)
    })

    it('내용만 업데이트 가능하다', async () => {
      const { updatePostSchema } = await import('@/lib/validations/board')
      const result = updatePostSchema.safeParse({
        content: '수정된 내용입니다. 충분히 깁니다.',
      })
      expect(result.success).toBe(true)
    })

    it('빈 객체도 허용한다', async () => {
      const { updatePostSchema } = await import('@/lib/validations/board')
      const result = updatePostSchema.safeParse({})
      expect(result.success).toBe(true)
    })
  })

  describe('createCommentSchema', () => {
    it('유효한 댓글 데이터를 통과시킨다', async () => {
      const { createCommentSchema } = await import('@/lib/validations/board')
      const result = createCommentSchema.safeParse({
        content: '좋은 글이네요!',
      })
      expect(result.success).toBe(true)
    })

    it('내용이 비어있으면 실패한다', async () => {
      const { createCommentSchema } = await import('@/lib/validations/board')
      const result = createCommentSchema.safeParse({
        content: '',
      })
      expect(result.success).toBe(false)
    })

    it('내용이 1000자를 초과하면 실패한다', async () => {
      const { createCommentSchema } = await import('@/lib/validations/board')
      const result = createCommentSchema.safeParse({
        content: 'A'.repeat(1001),
      })
      expect(result.success).toBe(false)
    })
  })
})
