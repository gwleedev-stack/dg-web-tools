/**
 * Tabs UI component - Simple implementation without external dependencies
 */
import type { ReactNode } from 'react'

interface TabsProps {
  defaultValue: string
  children: ReactNode
  className?: string
}

interface TabsListProps {
  children: ReactNode
  className?: string
}

interface TabsTriggerProps {
  value: string
  children: ReactNode
  className?: string
}

interface TabsContentProps {
  value: string
  children: ReactNode
  className?: string
}

// Simple tabs implementation
function Tabs({ defaultValue, children, className = '' }: TabsProps) {
  return <div className={className}>{children}</div>
}

function TabsList({ children, className = '' }: TabsListProps) {
  return <div className={`flex border-b border-gray-200 ${className}`}>{children}</div>
}

function TabsTrigger({ value, children, className = '' }: TabsTriggerProps) {
  return (
    <button
      className={`px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 focus:outline-none ${className}`}
      data-value={value}
    >
      {children}
    </button>
  )
}

function TabsContent({ value, children, className = '' }: TabsContentProps) {
  return <div className={`mt-4 ${className}`} data-value={value}>{children}</div>
}

export { Tabs, TabsList, TabsTrigger, TabsContent }
