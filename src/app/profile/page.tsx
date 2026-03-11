/**
 * Profile page with history, favorites, and settings
 * SPEC: SPEC-TOOLS-001 Phase 3.2, 3.3, 3.4
 */
'use client'

import { auth } from '@/lib/auth'
import { useEffect, useState } from 'react'
import type { Session } from 'next-auth'
import { Card } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { Clock, Heart, User, Settings } from 'lucide-react'
import { TOOLS_REGISTRY } from '@/lib/tools'

interface HistoryItem {
  id: string
  userId: string
  toolSlug: string
  createdAt: Date
}

interface FavoriteItem {
  id: string
  userId: string
  toolSlug: string
  createdAt: Date
}

interface User {
  id: string
  name?: string | null
  email: string
  image?: string | null
}

export default function ProfilePage() {
  const [session, setSession] = useState<Session | null>(null)
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [favorites, setFavorites] = useState<FavoriteItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check session
    auth().then((session) => {
      setSession(session)
      setLoading(false)

      if (session?.user) {
        // Load history and favorites
        Promise.all([
          fetch(`/api/history?userId=${session.user.id}`).then((res) =>
            res.json()
          ),
          fetch(`/api/favorites?userId=${session.user.id}`).then((res) =>
            res.json()
          ),
        ]).then(([historyData, favoritesData]) => {
          setHistory(historyData.history || [])
          setFavorites(favoritesData.favorites || [])
        })
      }
    })
  }, [])

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="text-center">로딩 중...</div>
      </div>
    )
  }

  if (!session || !session.user) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
            프로필
          </h1>
        </div>

        <Card className="rounded-xl border-gray-200 bg-gray-50 p-12 text-center dark:border-gray-800 dark:bg-gray-900">
          <p className="text-gray-500 dark:text-gray-400">
            로그인이 필요합니다.
          </p>
        </Card>
      </div>
    )
  }

  const user = session.user as User

  // Group history by date
  const groupedHistory = history.reduce((acc, item) => {
    const date = new Date(item.createdAt).toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
    if (!acc[date]) {
      acc[date] = []
    }
    acc[date].push(item)
    return acc
  }, {} as Record<string, HistoryItem[]>)

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">
          프로필
        </h1>
      </div>

      {/* User Info Card */}
      {/* eslint-disable-next-line @typescript-eslint/no-unused-vars */}
      <Card className="mb-6 rounded-xl border-gray-200 p-6 dark:border-gray-800">
        <div className="flex items-center gap-4">
          {user.image && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.image}
              alt={user.name || '사용자'}
              className="h-16 w-16 rounded-full"
            />
          )}
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
              {user.name || '사용자'}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {user.email}
            </p>
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="history">
        <TabsList className="mb-4">
          <TabsTrigger value="history">
            <Clock className="mr-2 h-4 w-4" />
            히스토리
          </TabsTrigger>
          <TabsTrigger value="favorites">
            <Heart className="mr-2 h-4 w-4" />
            즐겨찾기
          </TabsTrigger>
          <TabsTrigger value="settings">
            <Settings className="mr-2 h-4 w-4" />
            설정
          </TabsTrigger>
        </TabsList>

        {/* History Tab */}
        <TabsContent value="history">
          {Object.keys(groupedHistory).length === 0 ? (
            <Card className="rounded-xl border-gray-200 p-12 text-center dark:border-gray-800">
              <p className="text-gray-500 dark:text-gray-400">
                히스토리가 없습니다.
              </p>
            </Card>
          ) : (
            <div className="space-y-6">
              {Object.entries(groupedHistory).map(([date, items]) => (
                <div key={date}>
                  <h3 className="mb-3 text-sm font-semibold text-gray-500 dark:text-gray-400">
                    {date}
                  </h3>
                  <Card className="rounded-xl border-gray-200 dark:border-gray-800">
                    <div className="divide-y divide-gray-200 dark:divide-gray-800">
                      {items.map((item) => {
                        const tool = TOOLS_REGISTRY.find((t) => t.slug === item.toolSlug)
                        return (
                          <a
                            key={item.id}
                            href={`/tools/${tool?.category || 'developer'}/${item.toolSlug}`}
                            className="block px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-900"
                          >
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="font-medium text-gray-900 dark:text-gray-100">
                                  {tool?.name || item.toolSlug}
                                </p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                  {tool?.description}
                                </p>
                              </div>
                              <Clock className="h-4 w-4 text-gray-400" />
                            </div>
                          </a>
                        )
                      })}
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Favorites Tab */}
        <TabsContent value="favorites">
          {favorites.length === 0 ? (
            <Card className="rounded-xl border-gray-200 p-12 text-center dark:border-gray-800">
              <p className="text-gray-500 dark:text-gray-400">
                즐겨찾기한 도구가 없습니다.
              </p>
            </Card>
          ) : (
            <Card className="rounded-xl border-gray-200 dark:border-gray-800">
              <div className="divide-y divide-gray-200 dark:divide-gray-800">
                {favorites.map((item) => {
                  const tool = TOOLS_REGISTRY.find((t) => t.slug === item.toolSlug)
                  return (
                    <a
                      key={item.id}
                      href={`/tools/${tool?.category || 'developer'}/${item.toolSlug}`}
                      className="block px-4 py-3 hover:bg-gray-50 dark:hover:bg-gray-900"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900 dark:text-gray-100">
                            {tool?.name || item.toolSlug}
                          </p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {tool?.description}
                          </p>
                        </div>
                        <Heart className="h-4 w-4 fill-current text-red-500" />
                      </div>
                    </a>
                  )
                })}
              </div>
            </Card>
          )}
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings">
          <Card className="rounded-xl border-gray-200 p-6 dark:border-gray-800">
            <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-gray-100">
              계정 설정
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              설정 기능은 곧 제공될 예정입니다.
            </p>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
