/**
 * Tool type definitions
 */
export type ToolCategory = 'developer' | 'utility' | 'design' | 'converter' | 'text' | 'number' | 'web'

export interface Tool {
  slug: string
  name: string
  description: string
  category: ToolCategory
  icon: string
}
