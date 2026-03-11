/**
 * 커뮤니티 게시판 서버 액션
 * SPEC: SPEC-TOOLS-001 Phase 4 - Community Board
 */
'use server'

import { db } from '@/lib/db'
import { posts, comments, users } from '@/lib/db/schema'
import { eq, desc, and, count, sql } from 'drizzle-orm'
import { auth } from '@/lib/auth'
import { createPostSchema, updatePostSchema, createCommentSchema } from '@/lib/validations/board'

const POSTS_PER_PAGE = 10

/**
 * 게시글 목록 조회
 *
 * @MX:NOTE - 페이지네이션은 POSTS_PER_PAGE(10) 단위로 처리
 */
export async function getPosts(
  category?: string,
  page: number = 1
): Promise<{
  posts: Array<{
    id: string
    userId: string
    category: string
    title: string
    viewCount: number
    createdAt: Date
    authorName: string | null
    authorImage: string | null
    commentCount: number
  }>
  total: number
  page: number
  totalPages: number
}> {
  try {
    const offset = (page - 1) * POSTS_PER_PAGE

    // 카테고리 필터 조건
    const whereClause = category ? eq(posts.category, category) : undefined

    // 게시글 목록 조회 (작성자 정보 포함)
    const postList = await db
      .select({
        id: posts.id,
        userId: posts.userId,
        category: posts.category,
        title: posts.title,
        viewCount: posts.viewCount,
        createdAt: posts.createdAt,
        authorName: users.name,
        authorImage: users.image,
      })
      .from(posts)
      .leftJoin(users, eq(posts.userId, users.id))
      .where(whereClause)
      .orderBy(desc(posts.createdAt))
      .limit(POSTS_PER_PAGE)
      .offset(offset)

    // 전체 게시글 수 조회
    const totalResult = await db
      .select({ count: count() })
      .from(posts)
      .where(whereClause)

    const total = totalResult[0]?.count ?? 0

    // 댓글 수 조회
    const postIds = postList.map((p) => p.id)
    const commentCounts: Record<string, number> = {}

    if (postIds.length > 0) {
      for (const postId of postIds) {
        const result = await db
          .select({ count: count() })
          .from(comments)
          .where(eq(comments.postId, postId))
        commentCounts[postId] = result[0]?.count ?? 0
      }
    }

    return {
      posts: postList.map((p) => ({
        id: p.id,
        userId: p.userId,
        category: p.category,
        title: p.title,
        viewCount: p.viewCount ?? 0,
        createdAt: p.createdAt!,
        authorName: p.authorName ?? null,
        authorImage: p.authorImage ?? null,
        commentCount: commentCounts[p.id] ?? 0,
      })),
      total,
      page,
      totalPages: Math.ceil(total / POSTS_PER_PAGE),
    }
  } catch (error) {
    console.error('Failed to get posts:', error)
    throw error
  }
}

/**
 * 게시글 상세 조회
 */
export async function getPostById(id: string): Promise<{
  id: string
  userId: string
  category: string
  title: string
  content: string
  viewCount: number
  createdAt: Date
  updatedAt: Date
  authorName: string | null
  authorImage: string | null
} | null> {
  try {
    const result = await db
      .select({
        id: posts.id,
        userId: posts.userId,
        category: posts.category,
        title: posts.title,
        content: posts.content,
        viewCount: posts.viewCount,
        createdAt: posts.createdAt,
        updatedAt: posts.updatedAt,
        authorName: users.name,
        authorImage: users.image,
      })
      .from(posts)
      .leftJoin(users, eq(posts.userId, users.id))
      .where(eq(posts.id, id))
      .limit(1)

    if (result.length === 0) {
      return null
    }

    const post = result[0]
    return {
      id: post.id,
      userId: post.userId,
      category: post.category,
      title: post.title,
      content: post.content,
      viewCount: post.viewCount ?? 0,
      createdAt: post.createdAt!,
      updatedAt: post.updatedAt!,
      authorName: post.authorName ?? null,
      authorImage: post.authorImage ?? null,
    }
  } catch (error) {
    console.error('Failed to get post by ID:', error)
    throw error
  }
}

/**
 * 게시글 작성 (로그인 필요)
 *
 * @MX:ANCHOR - 인증 검사가 필수인 공개 API 경계점
 * @MX:REASON - 비로그인 사용자의 게시글 작성 방지
 */
export async function createPost(data: {
  category: string
  title: string
  content: string
}): Promise<{
  id: string
  userId: string
  category: string
  title: string
  content: string
  viewCount: number
  createdAt: Date
}> {
  // 인증 확인
  const session = await auth()
  if (!session?.user?.id) {
    throw new Error('로그인이 필요합니다')
  }

  // 입력 검증
  const validated = createPostSchema.safeParse(data)
  if (!validated.success) {
    throw new Error(validated.error.issues[0]?.message ?? '입력 데이터가 유효하지 않습니다')
  }

  try {
    const inserted = await db
      .insert(posts)
      .values({
        userId: session.user.id,
        category: validated.data.category,
        title: validated.data.title,
        content: validated.data.content,
      })
      .returning()

    const post = inserted[0]
    return {
      id: post.id,
      userId: post.userId,
      category: post.category,
      title: post.title,
      content: post.content,
      viewCount: post.viewCount ?? 0,
      createdAt: post.createdAt!,
    }
  } catch (error) {
    console.error('Failed to create post:', error)
    throw error
  }
}

/**
 * 게시글 수정 (작성자만 가능)
 */
export async function updatePost(
  id: string,
  data: { title?: string; content?: string }
): Promise<{
  id: string
  title: string
  content: string
  updatedAt: Date
} | null> {
  // 인증 확인
  const session = await auth()
  if (!session?.user?.id) {
    throw new Error('로그인이 필요합니다')
  }

  // 입력 검증
  const validated = updatePostSchema.safeParse(data)
  if (!validated.success) {
    throw new Error(validated.error.issues[0]?.message ?? '입력 데이터가 유효하지 않습니다')
  }

  try {
    // 게시글 존재 및 소유권 확인
    const existing = await db
      .select({ userId: posts.userId })
      .from(posts)
      .where(eq(posts.id, id))
      .limit(1)

    if (existing.length === 0) {
      return null
    }

    if (existing[0].userId !== session.user.id) {
      throw new Error('본인이 작성한 게시글만 수정할 수 있습니다')
    }

    const updated = await db
      .update(posts)
      .set({
        ...validated.data,
        updatedAt: new Date(),
      })
      .where(and(eq(posts.id, id), eq(posts.userId, session.user.id)))
      .returning()

    if (updated.length === 0) {
      return null
    }

    const post = updated[0]
    return {
      id: post.id,
      title: post.title,
      content: post.content,
      updatedAt: post.updatedAt!,
    }
  } catch (error) {
    console.error('Failed to update post:', error)
    throw error
  }
}

/**
 * 게시글 삭제 (작성자만 가능)
 */
export async function deletePost(id: string): Promise<boolean> {
  // 인증 확인
  const session = await auth()
  if (!session?.user?.id) {
    throw new Error('로그인이 필요합니다')
  }

  try {
    // 게시글 존재 및 소유권 확인
    const existing = await db
      .select({ userId: posts.userId })
      .from(posts)
      .where(eq(posts.id, id))
      .limit(1)

    if (existing.length === 0) {
      return false
    }

    if (existing[0].userId !== session.user.id) {
      throw new Error('본인이 작성한 게시글만 삭제할 수 있습니다')
    }

    await db
      .delete(posts)
      .where(and(eq(posts.id, id), eq(posts.userId, session.user.id)))

    return true
  } catch (error) {
    console.error('Failed to delete post:', error)
    throw error
  }
}

/**
 * 게시글 조회수 증가
 */
export async function incrementViewCount(id: string): Promise<void> {
  try {
    await db
      .update(posts)
      .set({ viewCount: sql`${posts.viewCount} + 1` })
      .where(eq(posts.id, id))
  } catch (error) {
    console.error('Failed to increment view count:', error)
    // 조회수 실패는 무시 (UX 저해 방지)
  }
}

/**
 * 댓글 목록 조회
 */
export async function getComments(postId: string): Promise<
  Array<{
    id: string
    postId: string
    userId: string
    content: string
    createdAt: Date
    authorName: string | null
    authorImage: string | null
  }>
> {
  try {
    const result = await db
      .select({
        id: comments.id,
        postId: comments.postId,
        userId: comments.userId,
        content: comments.content,
        createdAt: comments.createdAt,
        authorName: users.name,
        authorImage: users.image,
      })
      .from(comments)
      .leftJoin(users, eq(comments.userId, users.id))
      .where(eq(comments.postId, postId))
      .orderBy(comments.createdAt)

    return result.map((c) => ({
      id: c.id,
      postId: c.postId,
      userId: c.userId,
      content: c.content,
      createdAt: c.createdAt!,
      authorName: c.authorName ?? null,
      authorImage: c.authorImage ?? null,
    }))
  } catch (error) {
    console.error('Failed to get comments:', error)
    throw error
  }
}

/**
 * 댓글 작성 (로그인 필요)
 *
 * @MX:ANCHOR - 인증 검사가 필수인 공개 API 경계점
 * @MX:REASON - 비로그인 사용자의 댓글 작성 방지
 */
export async function createComment(
  postId: string,
  content: string
): Promise<{
  id: string
  postId: string
  userId: string
  content: string
  createdAt: Date
}> {
  // 인증 확인
  const session = await auth()
  if (!session?.user?.id) {
    throw new Error('로그인이 필요합니다')
  }

  // 입력 검증
  const validated = createCommentSchema.safeParse({ content })
  if (!validated.success) {
    throw new Error(validated.error.issues[0]?.message ?? '입력 데이터가 유효하지 않습니다')
  }

  try {
    const inserted = await db
      .insert(comments)
      .values({
        postId,
        userId: session.user.id,
        content: validated.data.content,
      })
      .returning()

    const comment = inserted[0]
    return {
      id: comment.id,
      postId: comment.postId,
      userId: comment.userId,
      content: comment.content,
      createdAt: comment.createdAt!,
    }
  } catch (error) {
    console.error('Failed to create comment:', error)
    throw error
  }
}

/**
 * 댓글 삭제 (작성자만 가능)
 */
export async function deleteComment(commentId: string): Promise<boolean> {
  // 인증 확인
  const session = await auth()
  if (!session?.user?.id) {
    throw new Error('로그인이 필요합니다')
  }

  try {
    // 댓글 존재 및 소유권 확인
    const existing = await db
      .select({ userId: comments.userId })
      .from(comments)
      .where(eq(comments.id, commentId))
      .limit(1)

    if (existing.length === 0) {
      return false
    }

    if (existing[0].userId !== session.user.id) {
      throw new Error('본인이 작성한 댓글만 삭제할 수 있습니다')
    }

    await db
      .delete(comments)
      .where(and(eq(comments.id, commentId), eq(comments.userId, session.user.id)))

    return true
  } catch (error) {
    console.error('Failed to delete comment:', error)
    throw error
  }
}
