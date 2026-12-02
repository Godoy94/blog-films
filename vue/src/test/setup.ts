import { beforeEach } from 'vitest'
import { resetDbForTests } from '../services/db'

beforeEach(() => {
  window.__ENV = { OMDB_API_KEY: '' }
  resetDbForTests()
})
