import { ApiResponse } from "./types/api"

export interface SignupData {
  email?: string
  password: string
  phone?: string
  firstname?: string
  lastname?: string
}

interface LoginResponse {
  user: {
    id: string
    email: string
    firstname?: string
    lastname?: string
    phone?: string
    profileImageUrl?: string
    roles: string[]
    status: string
    verificationLevel?: string
    trustScore?: number
  }
  permissions: string[]
  accessToken: string
  refreshToken: string
}

export const loginApi = async (email: string, password: string): Promise<LoginResponse> => {
  // MOCK DATA: Simulate successful login
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        user: {
          id: 'mock-user-123',
          email: email,
          firstname: 'Test',
          lastname: 'User',
          roles: ['user'],
          status: 'active',
        },
        permissions: [],
        accessToken: 'mock-access-token',
        refreshToken: 'mock-refresh-token',
      })
    }, 500)
  })
}

export const signupApi = async (data: SignupData): Promise<LoginResponse> => {
  // MOCK DATA: Simulate successful signup
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        user: {
          id: 'mock-user-123',
          email: data.email || 'test@example.com',
          firstname: data.firstname || 'Test',
          lastname: data.lastname || 'User',
          roles: ['user'],
          status: 'active',
        },
        permissions: [],
        accessToken: 'mock-access-token',
        refreshToken: 'mock-refresh-token',
      })
    }, 500)
  })
}

export const refreshTokenApi = async (): Promise<ApiResponse<{ jwt: string }>> => {
  // MOCK DATA: Simulate successful token refresh
  return {
    success: true,
    message: 'Refreshed',
    data: { jwt: 'mock-refreshed-token' }
  }
}

export const logoutApi = async () => {
  localStorage.removeItem('accessToken')
  localStorage.removeItem('refreshToken')
}