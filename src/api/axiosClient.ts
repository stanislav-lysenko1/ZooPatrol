import { create } from 'axios'

import { REQUEST_TIMEOUT } from '@/constants'

const API_BASE_URL = 'https://zoopatrol-dev.onrender.com'

export const client = create({
  baseURL: API_BASE_URL, // change to env
  timeout: REQUEST_TIMEOUT,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})
