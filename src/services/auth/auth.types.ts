export interface LoginPayload {
  username: string
  password: string
}

export interface LoginResponse {
  accessToken: string
  refreshToken: string
  user: User
}

export interface User {
  id: number
  firstName: string
  lastName: string
  email: string
  image: string
  role: string
}
