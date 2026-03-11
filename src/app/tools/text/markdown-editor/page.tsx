'use client'

/**
 * Markdown Editor Tool Page
 *
 * @MX:NOTE - 마크다운 편집 및 미리보기 기능, 실시간 변환
 */
import { useState, useCallback } from 'react'
import { toast } from 'sonner'
import ToolLayout from '@/components/tools/ToolLayout'
import { renderMarkdown } from '@/lib/tools/markdown-editor'
import { copyToClipboard } from '@/lib/utils/clipboard'
import { useToolHistory } from '@/hooks/useToolHistory'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export default function MarkdownEditorPage() {
  const [markdown, setMarkdown] = useState('')

  // 사용 기록 저장 훅
  useToolHistory('markdown-editor')

  // 복사 핸들러
  const handleCopy = async () => {
    if (!markdown) return
    try {
      await copyToClipboard(markdown)
      toast.success('클립보드에 복사되었습니다')
    } catch {
      toast.error('복사에 실패했습니다')
    }
  }

  // 마크다운 HTML 렌더링
  const html = renderMarkdown(markdown)

  return (
    <ToolLayout
      title="마크다운 에디터"
      description="마크다운을 작성하고 실시간으로 미리보기 합니다"
      toolSlug="markdown-editor"
    >
      <div className="space-y-4">
        {/* 입력/버튼 영역 */}
        <div className="flex justify-between gap-4">
          <div className="flex-1">
            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
              마크다운
            </label>
            <Textarea
              placeholder="# Hello World\n\nWrite your markdown here..."
              value={markdown}
              onChange={(e) => setMarkdown(e.target.value)}
              rows={20}
              className="font-mono"
            />
          </div>
          <div className="flex flex-col items-center gap-2">
            <Button
              variant="outline"
              onClick={handleCopy}
              disabled={!markdown}
              className="h-fit"
            >
              복사
            </Button>
          </div>
        </div>

        {/* 미리보기 영역 */}
        {markdown && (
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              미리보기
            </label>
            <div
              className="prose max-w-none rounded-lg border border-gray-200 bg-white p-6 dark:border-gray-700 dark:bg-gray-900"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          </div>
        )}
      </div>
    </ToolLayout>
  )
}
