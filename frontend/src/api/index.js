import { createHttpBackend } from './httpBackend'
import { createMockBackend } from '../mocks/mockBackend'

export const usingMocks = import.meta.env.VITE_USE_MOCKS === 'true'

export const backend = usingMocks
  ? createMockBackend()
  : createHttpBackend(import.meta.env.VITE_API_URL)
