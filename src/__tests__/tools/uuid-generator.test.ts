/**
 * UUID Generator tests
 *
 * @MX:NOTE - 브라우저 네이티브 API 테스트 (crypto.randomUUID)
 * @MX:ANCHOR - SPEC-TOOLS-002: UUID/ULID 생성기 기능
 * @MX:REASON - UUID v4, v7, ULID 생성 및 유효성 검증 필요
 */
import { describe, expect, it } from 'vitest'
import {
  generateUUIDv4,
  generateUUIDv7,
  generateULID,
  validateUUIDv4,
  validateUUIDv7,
  validateULID,
} from '@/lib/tools/uuid-generator'

describe('UUID Generator', () => {
  describe('generateUUIDv4', () => {
    it('should generate a valid UUID v4', () => {
      const uuid = generateUUIDv4()
      expect(validateUUIDv4(uuid)).toBe(true)
    })

    it('should generate different UUIDs on each call', () => {
      const uuid1 = generateUUIDv4()
      const uuid2 = generateUUIDv4()
      expect(uuid1).not.toBe(uuid2)
    })

    it('should generate UUIDs with correct format', () => {
      const uuid = generateUUIDv4()
      expect(uuid).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i)
    })
  })

  describe('generateUUIDv7', () => {
    it('should generate a valid UUID v7', () => {
      const uuid = generateUUIDv7()
      expect(validateUUIDv7(uuid)).toBe(true)
    })

    it('should generate different UUIDs on each call', () => {
      const uuid1 = generateUUIDv7()
      const uuid2 = generateUUIDv7()
      expect(uuid1).not.toBe(uuid2)
    })

    it('should generate UUIDs with correct format', () => {
      const uuid = generateUUIDv7()
      expect(uuid).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i)
    })
  })

  describe('generateULID', () => {
    it('should generate a valid ULID', () => {
      const ulid = generateULID()
      expect(validateULID(ulid)).toBe(true)
    })

    it('should generate different ULIDs on each call', () => {
      const ulid1 = generateULID()
      const ulid2 = generateULID()
      expect(ulid1).not.toBe(ulid2)
    })

    it('should generate ULIDs with correct format', () => {
      const ulid = generateULID()
      expect(ulid).toMatch(/^[0-9A-HJKMNP-Z]{26}$/)
    })

    it('should generate 26 character ULIDs', () => {
      const ulid = generateULID()
      expect(ulid).toHaveLength(26)
    })
  })

  describe('validateUUIDv4', () => {
    it('should validate valid UUID v4', () => {
      const validUUID = 'f47ac10b-58cc-4372-a567-0e02b2c3d479'
      expect(validateUUIDv4(validUUID)).toBe(true)
    })

    it('should reject invalid UUID v4 (wrong version)', () => {
      const invalidUUID = 'f47ac10b-58cc-1372-a567-0e02b2c3d479' // version 1
      expect(validateUUIDv4(invalidUUID)).toBe(false)
    })

    it('should reject invalid format', () => {
      const invalidUUID = 'invalid-uuid-format'
      expect(validateUUIDv4(invalidUUID)).toBe(false)
    })

    it('should reject empty string', () => {
      expect(validateUUIDv4('')).toBe(false)
    })
  })

  describe('validateUUIDv7', () => {
    it('should validate valid UUID v7', () => {
      const validUUID = '017f22e2-79b0-7cc3-98c4-dc0c0c07398a'
      expect(validateUUIDv7(validUUID)).toBe(true)
    })

    it('should reject invalid UUID v7 (wrong version)', () => {
      const invalidUUID = 'f47ac10b-58cc-4372-a567-0e02b2c3d479' // version 4
      expect(validateUUIDv7(invalidUUID)).toBe(false)
    })

    it('should reject invalid format', () => {
      const invalidUUID = 'invalid-uuid-format'
      expect(validateUUIDv7(invalidUUID)).toBe(false)
    })

    it('should reject empty string', () => {
      expect(validateUUIDv7('')).toBe(false)
    })
  })

  describe('validateULID', () => {
    it('should validate valid ULID', () => {
      const validULID = '01ARZ3NDEKTSV4RRFFQ69G5FAV'
      expect(validateULID(validULID)).toBe(true)
    })

    it('should reject invalid characters', () => {
      const invalidULID = '01arz3ndektsv4rrffq69g5fao' // lowercase not allowed
      expect(validateULID(invalidULID)).toBe(false)
    })

    it('should reject wrong length', () => {
      const invalidULID = '01ARZ3NDEKTSV4RRFFQ69G5F'
      expect(validateULID(invalidULID)).toBe(false)
    })

    it('should reject empty string', () => {
      expect(validateULID('')).toBe(false)
    })
  })
})
