import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, beforeEach } from 'vitest'
import { resetDbForTests } from '../services/db'

beforeEach(() => {
  window.__ENV = { OMDB_API_KEY: '' }
  resetDbForTests()
})

afterEach(() => {
  cleanup()
})
