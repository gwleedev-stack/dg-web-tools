/**
 * 환경 변수 검증 스키마
 *
 * @MX:NOTE - 데이터베이스 연결 및 보안 설정을 위한 환경 변수 검증
 */
import { z } from 'zod'

export const envSchema = z.object({
  // 데이터베이스 URL (필수)
  DATABASE_URL: z.string().url('DATABASE_URL은 유효한 URL이어야 합니다').min(1),

  // OAuth 제공자 ID (필수 - Google OAuth)
  GOOGLE_ID: z.string().min(1, 'GOOGLE_ID는 필수입니다'),

  // OAuth 제공자 Secret (필수)
  GOOGLE_SECRET: z.string().min(1, 'GOOGLE_SECRET는 필수입니다'),

  // NextAuth URL (필수)
  NEXTAUTH_URL: z.string().url('NEXTAUTH_URL은 유효한 URL이어야 합니다').min(1),

  // NextAuth Secret (필수)
  NEXTAUTH_SECRET: z.string().min(32, 'NEXTAUTH_SECRET는 최소 32자 이상이어야 합니다'),

  // 애플리케이션 URL (선택)
  NEXT_PUBLIC_APP_URL: z.string().url().optional(),
})

/**
 * 환경 변수 타입 추론
 */
export type Env = z.infer<typeof envSchema>

/**
 * 환경 변수 검증 및 반환
 */
export function validateEnv(): Env {
  const env = envSchema.safeParse({
    DATABASE_URL: process.env.DATABASE_URL,
    GOOGLE_ID: process.env.GOOGLE_ID,
    GOOGLE_SECRET: process.env.GOOGLE_SECRET,
    NEXTAUTH_URL: process.env.NEXTAUTH_URL,
    NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  })

  if (!env.success) {
    const errors = env.error.issues
      .map((e) => `${e.path.join('.')}: ${e.message}`)
      .join('\n')
    throw new Error(`환경 변수 검증 실패:\n${errors}`)
  }

  return env.data
}
