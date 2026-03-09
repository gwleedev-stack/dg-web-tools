/**
 * RED Phase: Tests for React components
 * Validates component rendering behavior
 */
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import React from 'react'

import ToolCard from '@/components/tools/ToolCard'
import type { Tool } from '@/lib/tools'

const mockTool: Tool = {
  slug: 'formatter',
  name: '코드 포매터',
  description: 'HTML, CSS, JS, JSON 코드를 자동으로 정렬합니다',
  category: 'developer',
  icon: 'Code',
}

describe('ToolCard component', () => {
  it('should render tool name', () => {
    render(<ToolCard tool={mockTool} />)
    expect(screen.getByText('코드 포매터')).toBeInTheDocument()
  })

  it('should render tool description', () => {
    render(<ToolCard tool={mockTool} />)
    expect(
      screen.getByText('HTML, CSS, JS, JSON 코드를 자동으로 정렬합니다')
    ).toBeInTheDocument()
  })

  it('should render category badge', () => {
    render(<ToolCard tool={mockTool} />)
    expect(screen.getByText('developer')).toBeInTheDocument()
  })

  it('should have a link to the tool page', () => {
    render(<ToolCard tool={mockTool} />)
    const link = screen.getByRole('link')
    expect(link).toHaveAttribute('href', '/tools/developer/formatter')
  })
})
