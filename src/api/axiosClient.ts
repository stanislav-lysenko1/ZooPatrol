import { create } from 'axios'

import { REQUEST_TIMEOUT } from '@/constants'

const baseURL = process.env.EXPO_PUBLIC_API_BASE_URL

if (!baseURL) throw new Error('Missing EXPO_PUBLIC_API_BASE_URL')

export const client = create({
  baseURL,
  timeout: REQUEST_TIMEOUT,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})
