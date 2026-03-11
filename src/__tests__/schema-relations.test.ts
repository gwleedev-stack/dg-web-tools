/**
 * Schema tests - validates Drizzle ORM table structures match SPEC-TOOLS-001 Section 4.2
 */
import { describe, it, expect } from 'vitest'

import {
  users,
  toolHistory,
  favorites,
  posts,
  comments,
  usersRelations,
  toolHistoryRelations,
  favoritesRelations,
  postsRelations,
  commentsRelations,
} from '@/lib/db/schema'

describe('Schema table structures', () => {
  describe('users table fields', () => {
    it('should have id (uuid) column', () => {
      expect(users).toHaveProperty('id')
    })

    it('should have email column', () => {
      expect(users).toHaveProperty('email')
    })

    it('should have name column', () => {
      expect(users).toHaveProperty('name')
    })

    it('should have image column', () => {
      expect(users).toHaveProperty('image')
    })

    it('should have createdAt column', () => {
      expect(users).toHaveProperty('createdAt')
    })

    it('should have updatedAt column', () => {
      expect(users).toHaveProperty('updatedAt')
    })
  })

  describe('toolHistory table fields', () => {
    it('should have id column', () => {
      expect(toolHistory).toHaveProperty('id')
    })

    it('should have userId column', () => {
      expect(toolHistory).toHaveProperty('userId')
    })

    it('should have toolSlug column', () => {
      expect(toolHistory).toHaveProperty('toolSlug')
    })

    it('should have inputData (jsonb) column', () => {
      expect(toolHistory).toHaveProperty('inputData')
    })

    it('should have createdAt column', () => {
      expect(toolHistory).toHaveProperty('createdAt')
    })
  })

  describe('favorites table fields', () => {
    it('should have id column', () => {
      expect(favorites).toHaveProperty('id')
    })

    it('should have userId column', () => {
      expect(favorites).toHaveProperty('userId')
    })

    it('should have toolSlug column', () => {
      expect(favorites).toHaveProperty('toolSlug')
    })

    it('should have createdAt column', () => {
      expect(favorites).toHaveProperty('createdAt')
    })
  })

  describe('posts table fields', () => {
    it('should have id column', () => {
      expect(posts).toHaveProperty('id')
    })

    it('should have userId column', () => {
      expect(posts).toHaveProperty('userId')
    })

    it('should have category column', () => {
      expect(posts).toHaveProperty('category')
    })

    it('should have title column', () => {
      expect(posts).toHaveProperty('title')
    })

    it('should have content column', () => {
      expect(posts).toHaveProperty('content')
    })

    it('should have viewCount column', () => {
      expect(posts).toHaveProperty('viewCount')
    })

    it('should have createdAt column', () => {
      expect(posts).toHaveProperty('createdAt')
    })

    it('should have updatedAt column', () => {
      expect(posts).toHaveProperty('updatedAt')
    })
  })

  describe('comments table fields', () => {
    it('should have postId column', () => {
      expect(comments).toHaveProperty('postId')
    })

    it('should have userId column', () => {
      expect(comments).toHaveProperty('userId')
    })

    it('should have content column', () => {
      expect(comments).toHaveProperty('content')
    })

    it('should have createdAt column', () => {
      expect(comments).toHaveProperty('createdAt')
    })

    it('should have updatedAt column', () => {
      expect(comments).toHaveProperty('updatedAt')
    })
  })
})

describe('Schema relations', () => {
  it('should define usersRelations', () => {
    expect(usersRelations).toBeDefined()
  })

  it('should define toolHistoryRelations', () => {
    expect(toolHistoryRelations).toBeDefined()
  })

  it('should define favoritesRelations', () => {
    expect(favoritesRelations).toBeDefined()
  })

  it('should define postsRelations', () => {
    expect(postsRelations).toBeDefined()
  })

  it('should define commentsRelations', () => {
    expect(commentsRelations).toBeDefined()
  })
})
