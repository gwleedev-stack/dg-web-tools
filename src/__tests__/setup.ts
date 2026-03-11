import '@testing-library/jest-dom'
import { vi } from 'vitest'

// Mock NextAuth
vi.mock('next-auth', () => ({
  default: vi.fn().mockReturnValue({
    handlers: {
      GET: vi.fn(),
      POST: vi.fn(),
    },
    signIn: vi.fn(),
    signOut: vi.fn(),
    auth: vi.fn().mockResolvedValue(null),
  }),
}))

// Mock database connection for tests
// select 체인: .select().from().leftJoin().where().orderBy().limit().offset() 지원
const makeSelectChain = (resolveWith: unknown[] = []) => {
  const chain: Record<string, unknown> = {}
  const methods = ['from', 'leftJoin', 'where', 'orderBy', 'limit', 'offset']
  for (const method of methods) {
    chain[method] = vi.fn().mockReturnValue(chain)
  }
  // 최종 await 가능하도록 then 추가
  chain.then = (resolve: (value: unknown) => unknown) => Promise.resolve(resolveWith).then(resolve)
  return chain
}

vi.mock('@/lib/db', () => ({
  db: {
    insert: vi.fn().mockReturnValue({
      values: vi.fn().mockReturnValue({
        onConflictDoNothing: vi.fn().mockReturnValue({
          returning: vi.fn().mockResolvedValue([]),
        }),
        returning: vi.fn().mockResolvedValue([]),
      }),
    }),
    select: vi.fn().mockImplementation(() => makeSelectChain([])),
    delete: vi.fn().mockReturnValue({
      where: vi.fn().mockReturnValue({
        returning: vi.fn().mockResolvedValue([]),
      }),
    }),
    update: vi.fn().mockReturnValue({
      set: vi.fn().mockReturnValue({
        where: vi.fn().mockReturnValue({
          returning: vi.fn().mockResolvedValue([]),
        }),
      }),
    }),
  },
}))
