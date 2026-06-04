import { http } from '@/services/http/http'
import type { LoginPayload, LoginResponse } from '../../types/auth.types'

export async function login(payload: LoginPayload) {
    const response = await http.post<LoginResponse>('/auth/login', payload)
  return response.data
}

export async function getMe() {
  const response = await http.get('/auth/me')

  return response.data
}
