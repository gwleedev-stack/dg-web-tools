'use client'

/**
 * Header component
 * Main navigation with logo, links, theme toggle, and login/logout button
 *
 * @MX:NOTE - 로그인 시 사용자 아바타와 프로필 메뉴 표시
 */
import Link from 'next/link'
import { Menu, User, LogOut, LayoutDashboard } from 'lucide-react'
import { signOut, useSession } from 'next-auth/react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Separator } from '@/components/ui/separator'
import ThemeToggle from './ThemeToggle'
// @MX:NOTE: SheetTrigger does not support asChild (uses @base-ui/react, not Radix UI)
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

const navLinks = [
  { href: '/tools', label: '도구' },
  { href: '/board', label: '게시판' },
]

export default function Header() {
  const { data: session, status } = useSession()

  const handleLogout = async () => {
    try {
      await signOut({ callbackUrl: '/' })
      toast.success('로그아웃되었습니다')
    } catch {
      toast.error('로그아웃에 실패했습니다')
    }
  }

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full',
        'border-b border-gray-200 dark:border-gray-800',
        'bg-white/80 backdrop-blur-sm dark:bg-gray-950/80'
      )}
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className={cn(
            'text-lg font-bold tracking-tight',
            'text-gray-900 hover:text-indigo-600',
            'dark:text-gray-100 dark:hover:text-indigo-400',
            'transition-colors duration-200'
          )}
        >
          DG Web Tools
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'text-sm font-medium',
                'text-gray-600 hover:text-gray-900',
                'dark:text-gray-400 dark:hover:text-gray-100',
                'transition-colors duration-200'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right side actions */}
        <div className="flex items-center gap-2">
          <ThemeToggle />

          {/* Auth buttons */}
          {status === 'authenticated' ? (
            <>
              {/* Profile link */}
              <Link href="/profile">
                <Button
                  variant="outline"
                  size="sm"
                  className={cn(
                    'hidden md:flex gap-2',
                    'border-gray-200 text-gray-700',
                    'hover:border-indigo-300 hover:text-indigo-600',
                    'dark:border-gray-700 dark:text-gray-300',
                    'dark:hover:border-indigo-700 dark:hover:text-indigo-400'
                  )}
                >
                  <User className="h-4 w-4" />
                  <span className="hidden sm:inline">
                    {session.user?.name || '프로필'}
                  </span>
                </Button>
              </Link>

              {/* Logout button (desktop) */}
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className={cn(
                  'hidden md:flex gap-2 text-gray-600',
                  'hover:bg-gray-100 hover:text-gray-900',
                  'dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100'
                )}
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          ) : (
            /* Login button */
            <Link href="/auth/signin">
              <Button
                variant="outline"
                size="sm"
                className={cn(
                  'hidden md:flex',
                  'border-gray-200 text-gray-700',
                  'hover:border-indigo-300 hover:text-indigo-600',
                  'dark:border-gray-700 dark:text-gray-300',
                  'dark:hover:border-indigo-700 dark:hover:text-indigo-400'
                )}
              >
                로그인
              </Button>
            </Link>
          )}

          {/* Mobile menu */}
          <Sheet>
            <SheetTrigger
              className="md:hidden h-9 w-9 inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              aria-label="메뉴 열기"
            >
              <Menu className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-64">
              <SheetHeader>
                <SheetTitle>
                  <Link href="/" className="font-bold text-indigo-600">
                    DG Web Tools
                  </Link>
                </SheetTitle>
              </SheetHeader>
              <Separator className="my-4" />
              <nav className="flex flex-col gap-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      'text-sm font-medium px-2 py-1.5 rounded-md',
                      'text-gray-700 hover:bg-gray-100 hover:text-gray-900',
                      'dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-gray-100',
                      'transition-colors duration-200'
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
                <Separator className="my-2" />

                {/* Auth section (mobile) */}
                {status === 'authenticated' ? (
                  <>
                    <Link href="/profile">
                      <Button variant="outline" size="sm" className="w-full gap-2">
                        <User className="h-4 w-4" />
                        프로필
                      </Button>
                    </Link>
                    <Button variant="ghost" size="sm" onClick={handleLogout} className="w-full gap-2 justify-start">
                      <LogOut className="h-4 w-4" />
                      로그아웃
                    </Button>
                  </>
                ) : (
                  <Link href="/auth/signin">
                    <Button variant="outline" size="sm" className="w-full">
                      로그인
                    </Button>
                  </Link>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
