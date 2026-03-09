/**
 * Database connection using NeonDB serverless
 */
import { neon } from '@neondatabase/serverless'
import { drizzle } from 'drizzle-orm/neon-http'
import * as schema from './schema'

// NeonDB serverless connection
const sql = neon(process.env.DATABASE_URL!)

// Drizzle ORM instance with schema
export const db = drizzle(sql, { schema })

export type Database = typeof db
