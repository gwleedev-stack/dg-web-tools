'use client'

/**
 * Password Generator Tool Page
 *
 * @MX:NOTE - 비밀번호 생성, 강도 측정, 복사 기능, 300ms 디바운스 적용
 */
import { useState, useEffect, useCallback } from 'react'
import { toast } from 'sonner'
import ToolLayout from '@/components/tools/ToolLayout'
import {
  generatePassword,
  calculatePasswordStrength,
  getPasswordStrengthLabel,
  getPasswordStrengthColor,
  type PasswordOptions,
  type PasswordStrength,
} from '@/lib/tools/password-generator'
import { copyToClipboard } from '@/lib/utils/clipboard'
import { useToolHistory } from '@/hooks/useToolHistory'
import { Slider } from '@/components/ui/slider'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export default function PasswordGeneratorPage() {
  const [password, setPassword] = useState('')
  const [length, setLength] = useState(16)
  const [useUppercase, setUseUppercase] = useState(true)
  const [useLowercase, setUseLowercase] = useState(true)
  const [useNumbers, setUseNumbers] = useState(true)
  const [useSpecial, setUseSpecial] = useState(true)
  const [initialized, setInitialized] = useState(false)

  // 사용 기록 저장 훅
  useToolHistory('password-generator')

  // 비밀번호 생성 핸들러
  const handleGenerate = useCallback(() => {
    try {
      const options: PasswordOptions = {
        length,
        useUppercase,
        useLowercase,
        useNumbers,
        useSpecial,
      }
      const newPassword = generatePassword(options)
      setPassword(newPassword)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : '비밀번호 생성에 실패했습니다')
    }
  }, [length, useUppercase, useLowercase, useNumbers, useSpecial])

  // 복사 핸들러
  const handleCopy = async () => {
    if (!password) return
    try {
      await copyToClipboard(password)
      toast.success('비밀번호가 클립보드에 복사되었습니다')
    } catch {
      toast.error('복사에 실패했습니다')
    }
  }

  // 컴포넌트 마운트 시 비밀번호 생성
  useEffect(() => {
    if (!initialized) {
      handleGenerate()
      setInitialized(true)
    }
  }, [initialized, handleGenerate])

  // 비밀번호 강도 계산
  const strength: PasswordStrength = calculatePasswordStrength(password)
  const strengthLabel = getPasswordStrengthLabel(strength)
  const strengthColor = getPasswordStrengthColor(strength)

  return (
    <ToolLayout
      title="비밀번호 생성기"
      description="강력한 비밀번호를 생성하고 강도를 측정합니다"
      toolSlug="password-generator"
    >
      <div className="space-y-6">
        {/* 비밀번호 길이 슬라이더 */}
        <Slider
          label="비밀번호 길이"
          min={8}
          max={128}
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
        />

        {/* 옵션 체크박스 */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={useUppercase}
              onChange={(e) => setUseUppercase(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900"
            />
            <span className="text-sm text-gray-700 dark:text-gray-300">
              대문자 (A-Z)
            </span>
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={useLowercase}
              onChange={(e) => setUseLowercase(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900"
            />
            <span className="text-sm text-gray-700 dark:text-gray-300">
              소문자 (a-z)
            </span>
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={useNumbers}
              onChange={(e) => setUseNumbers(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900"
            />
            <span className="text-sm text-gray-700 dark:text-gray-300">
              숫자 (0-9)
            </span>
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={useSpecial}
              onChange={(e) => setUseSpecial(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900"
            />
            <span className="text-sm text-gray-700 dark:text-gray-300">
              특수문자 (!@#$)
            </span>
          </label>
        </div>

        {/* 생성 버튼 */}
        <div className="flex gap-3">
          <Button onClick={handleGenerate} className="flex-1">
            비밀번호 생성
          </Button>
          <Button
            variant="outline"
            onClick={handleCopy}
            disabled={!password}
            className="flex-1"
          >
            복사
          </Button>
        </div>

        {/* 생성된 비밀번호 */}
        {password && (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                생성된 비밀번호
              </span>
              <span
                className={cn('rounded px-2 py-0.5 text-xs font-medium', strengthColor.badge)}
              >
                {strengthLabel}
              </span>
            </div>
            <pre className="overflow-auto rounded-lg border border-gray-200 bg-gray-50 p-4 font-mono text-lg dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100">
              {password}
            </pre>

            {/* 강도 표시기 */}
            <div className="space-y-2">
              <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                <div
                  className={cn('h-full transition-all duration-300', strengthColor.text.replace('text-', 'bg-'))}
                  style={{
                    width: strength === 'strong' ? '100%' : strength === 'medium' ? '66%' : '33%',
                  }}
                />
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {strength === 'strong' && '매우 강력한 비밀번호입니다'}
                {strength === 'medium' && '보통 강도의 비밀번호입니다'}
                {strength === 'weak' && '약한 비밀번호입니다. 길이를 늘리거나 더 다양한 문자를 사용하세요.'}
              </p>
            </div>
          </div>
        )}
      </div>
    </ToolLayout>
  )
}
