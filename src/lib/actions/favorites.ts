/**
 * Favorites management server actions
 * SPEC: SPEC-TOOLS-001 Phase 3.4
 */
'use server'

import { db } from '@/lib/db'
import { favorites } from '@/lib/db/schema'
import { eq, and, desc } from 'drizzle-orm'

/**
 * Toggle favorite status for a tool
 * @param userId - User ID
 * @param toolSlug - Tool slug identifier
 * @returns Favorite record (added or removed)
 */
export async function toggleFavorite(
  userId: string,
  toolSlug: string
): Promise<{
  id: string
  userId: string
  toolSlug: string
} | null> {
  try {
    if (!userId || !toolSlug) {
      throw new Error('userId and toolSlug are required')
    }

    // Check if already favorited
    const existing = await isFavorite(userId, toolSlug)

    if (existing) {
      // Remove favorite
      const deleted = await db
        .delete(favorites)
        .where(and(eq(favorites.userId, userId), eq(favorites.toolSlug, toolSlug)))
        .returning()

      return deleted[0] || null
    } else {
      // Add favorite
      const inserted = await db
        .insert(favorites)
        .values({ userId, toolSlug })
        .onConflictDoNothing()
        .returning()

      return inserted[0] || null
    }
  } catch (error) {
    console.error('Failed to toggle favorite:', error)
    throw error
  }
}

/**
 * Get all favorites for a user
 * @param userId - User ID
 * @returns Array of favorite records sorted by date (newest first)
 */
export async function getUserFavorites(
  userId: string
): Promise<
  Array<{
    id: string
    userId: string
    toolSlug: string
    createdAt: Date
  }>
> {
  try {
    const favoritesList = await db
      .select()
      .from(favorites)
      .where(eq(favorites.userId, userId))
      .orderBy(desc(favorites.createdAt))

    return favoritesList.map((f) => ({
      id: f.id,
      userId: f.userId,
      toolSlug: f.toolSlug,
      createdAt: f.createdAt!,
    }))
  } catch (error) {
    console.error('Failed to get user favorites:', error)
    throw error
  }
}

/**
 * Check if a tool is in user's favorites
 * @param userId - User ID
 * @param toolSlug - Tool slug identifier
 * @returns true if favorited, false otherwise
 */
export async function isFavorite(
  userId: string,
  toolSlug: string
): Promise<boolean> {
  try {
    const result = await db
      .select()
      .from(favorites)
      .where(and(eq(favorites.userId, userId), eq(favorites.toolSlug, toolSlug)))
      .limit(1)

    return result.length > 0
  } catch (error) {
    console.error('Failed to check favorite status:', error)
    throw error
  }
}
