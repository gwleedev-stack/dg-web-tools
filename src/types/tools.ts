/**
 * Tool type definitions
 */
export type ToolCategory = 'developer' | 'text' | 'image' | 'network'

export interface Tool {
  slug: string
  name: string
  description: string
  category: ToolCategory
  icon: string
}
