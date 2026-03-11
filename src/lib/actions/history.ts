/**
 * Tool history server actions
 * SPEC: SPEC-TOOLS-001 Phase 3.3
 */
'use server'

import { db } from '@/lib/db'
import { toolHistory } from '@/lib/db/schema'
import { desc, eq } from 'drizzle-orm'

/**
 * Save tool usage history (non-blocking, async)
 * @param userId - User ID
 * @param toolSlug - Tool slug identifier
 * @param inputData - Optional input data metadata
 */
export async function saveHistory(
  userId: string,
  toolSlug: string,
  inputData?: Record<string, unknown>
): Promise<void> {
  try {
    await db.insert(toolHistory).values({
      userId,
      toolSlug,
      inputData: inputData ? (inputData as unknown) : null,
    })
  } catch (error) {
    console.error('Failed to save history:', error)
    throw error
  }
}

/**
 * Get user's tool history sorted by date (newest first)
 * @param userId - User ID
 * @param limit - Maximum number of records to return
 * @returns Array of history records
 */
export async function getUserHistory(
  userId: string,
  limit: number = 50
): Promise<
  Array<{
    id: string
    userId: string
    toolSlug: string
    createdAt: Date
  }>
> {
  try {
    const history = await db
      .select()
      .from(toolHistory)
      .where(eq(toolHistory.userId, userId))
      .orderBy(desc(toolHistory.createdAt))
      .limit(limit)

    return history.map((h) => ({
      id: h.id,
      userId: h.userId,
      toolSlug: h.toolSlug,
      createdAt: h.createdAt!,
    }))
  } catch (error) {
    console.error('Failed to get user history:', error)
    throw error
  }
}

/**
 * Delete a specific history entry
 * @param historyId - History entry ID
 * @param userId - User ID (for authorization)
 * @returns Deleted history entry
 */
export async function deleteHistory(
  historyId: string,
  userId: string
): Promise<{ id: string; userId: string; toolSlug: string } | null> {
  try {
    const deleted = await db
      .delete(toolHistory)
      .where(eq(toolHistory.id, historyId))
      .returning()

    // Verify the record belonged to the user
    if (deleted.length > 0 && deleted[0].userId !== userId) {
      throw new Error('Unauthorized: Cannot delete another users history')
    }

    return deleted[0] || null
  } catch (error) {
    console.error('Failed to delete history:', error)
    throw error
  }
}
