'use client'

/**
 * Meta Tag Generator Tool Page
 *
 * @MX:NOTE - SEO 메타 태그 생성기, 미리보기 및 코드 복사
 */
import { useState, useCallback, useMemo } from 'react'
import { toast } from 'sonner'
import ToolLayout from '@/components/tools/ToolLayout'
import {
  generateMetaTags,
  generateOpenGraphTags,
  generateTwitterCardTags,
  type MetaTagConfig,
} from '@/lib/tools/meta-tag-generator'
import { copyToClipboard } from '@/lib/utils/clipboard'
import { useToolHistory } from '@/hooks/useToolHistory'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function MetaTagGeneratorPage() {
  const [config, setConfig] = useState<MetaTagConfig>({
    title: '',
    description: '',
    keywords: '',
    url: '',
    image: '',
    type: 'website',
    siteName: '',
    author: '',
    twitterCard: 'summary_large_image',
    locale: 'ko_KR',
    noIndex: false,
  })

  // 사용 기록 저장 훅
  useToolHistory('meta-tag-generator')

  // 메타 태그 생성
  const metaTags = useMemo(() => {
    return [
      generateMetaTags(config),
      generateOpenGraphTags(config),
      generateTwitterCardTags(config),
    ].filter(Boolean).join('\n\n')
  }, [config])

  // 복사 핸들러
  const handleCopy = useCallback(async () => {
    if (!metaTags) return
    try {
      await copyToClipboard(metaTags)
      toast.success('메타 태그가 복사되었습니다')
    } catch {
      toast.error('복사에 실패했습니다')
    }
  }, [metaTags])

  return (
    <ToolLayout
      title="메타 태그 생성기"
      description="SEO 최적화를 위한 메타 태그를 생성합니다"
      toolSlug="meta-tag-generator"
    >
      <div className="space-y-6">
        {/* 기본 정보 */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
            기본 정보
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                제목
              </label>
              <Input
                type="text"
                value={config.title}
                onChange={(e) => setConfig({ ...config, title: e.target.value })}
                placeholder="페이지 제목"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                작성자
              </label>
              <Input
                type="text"
                value={config.author}
                onChange={(e) => setConfig({ ...config, author: e.target.value })}
                placeholder="작성자 이름"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              설명
            </label>
            <Textarea
              value={config.description}
              onChange={(e) => setConfig({ ...config, description: e.target.value })}
              placeholder="페이지 설명"
              rows={3}
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              키워드
            </label>
            <Input
              type="text"
              value={config.keywords}
              onChange={(e) => setConfig({ ...config, keywords: e.target.value })}
              placeholder="키워드1, 키워드2, 키워드3"
            />
          </div>
        </div>

        {/* URL 및 이미지 */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
            URL 및 이미지
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                페이지 URL
              </label>
              <Input
                type="url"
                value={config.url}
                onChange={(e) => setConfig({ ...config, url: e.target.value })}
                placeholder="https://example.com/page"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                대표 이미지
              </label>
              <Input
                type="url"
                value={config.image}
                onChange={(e) => setConfig({ ...config, image: e.target.value })}
                placeholder="https://example.com/image.jpg"
              />
            </div>
          </div>
        </div>

        {/* Open Graph 설정 */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Open Graph
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                사이트 이름
              </label>
              <Input
                type="text"
                value={config.siteName}
                onChange={(e) => setConfig({ ...config, siteName: e.target.value })}
                placeholder="사이트 이름"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                타입
              </label>
              <select
                value={config.type}
                onChange={(e) => setConfig({ ...config, type: e.target.value as 'website' | 'article' })}
                className="w-full rounded-lg border border-gray-300 bg-white p-2.5 text-sm dark:border-gray-700 dark:bg-gray-900"
              >
                <option value="website">Website</option>
                <option value="article">Article</option>
              </select>
            </div>
          </div>
        </div>

        {/* Twitter Card 설정 */}
        <div className="space-y-4">
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Twitter Card
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                카드 타입
              </label>
              <select
                value={config.twitterCard}
                onChange={(e) => setConfig({ ...config, twitterCard: e.target.value as any })}
                className="w-full rounded-lg border border-gray-300 bg-white p-2.5 text-sm dark:border-gray-700 dark:bg-gray-900"
              >
                <option value="summary">Summary</option>
                <option value="summary_large_image">Summary Large Image</option>
                <option value="app">App</option>
                <option value="player">Player</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                로케일
              </label>
              <Input
                type="text"
                value={config.locale}
                onChange={(e) => setConfig({ ...config, locale: e.target.value })}
                placeholder="ko_KR"
              />
            </div>
          </div>
        </div>

        {/* Robots 설정 */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="noIndex"
            checked={config.noIndex}
            onChange={(e) => setConfig({ ...config, noIndex: e.target.checked })}
            className="h-4 w-4 rounded border-gray-300"
          />
          <label htmlFor="noIndex" className="text-sm text-gray-700 dark:text-gray-300">
            검색 엔진 색인 제외 (noindex)
          </label>
        </div>

        {/* 생성된 메타 태그 */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
              생성된 메타 태그
            </label>
            <Badge variant="outline">{metaTags.split('\n').length} 태그</Badge>
          </div>
          <Textarea
            value={metaTags}
            readOnly
            rows={20}
            className="font-mono text-xs"
          />
          <Button onClick={handleCopy} className="w-full">
            전체 복사
          </Button>
        </div>
      </div>
    </ToolLayout>
  )
}
