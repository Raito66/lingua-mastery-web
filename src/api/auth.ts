import axios, { type AxiosResponse, type InternalAxiosRequestConfig } from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 30000,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

/** 請求送出後，登入有沒有變過（登出、換帳號、改密碼，或在別的分頁換了 token） */
const isCurrentLogin = (config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem('token')
  return config.headers.Authorization === (token ? `Bearer ${token}` : undefined)
}

/** 持續使用時，伺服器會換發新 token，存起來就不會被登出 */
const saveNewToken = (response: AxiosResponse) => {
  const newToken = response.headers['x-new-token']
  if (newToken && isCurrentLogin(response.config)) localStorage.setItem('token', newToken)
  return response
}

api.interceptors.response.use(
  saveNewToken,
  (error) => {
    if (error.response?.status === 401) {
      const path: string = error.config?.url ?? ''
      // 舊 token 失效時，別的分頁可能已經換成新的，不能把新的登入清掉
      if (!path.startsWith('/api/auth') && isCurrentLogin(error.config)) {
        localStorage.removeItem('token')
        localStorage.removeItem('email')
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)

export interface AuthResponse {
  token: string
  email: string
}

export interface MessageResponse {
  message: string
}

export const register = (email: string, password: string, displayName: string) =>
  api.post<MessageResponse>('/api/auth/register', { email, password, displayName })

export const login = (email: string, password: string) =>
  api.post<AuthResponse>('/api/auth/login', { email, password })

export const verifyEmail = (token: string) =>
  api.get<MessageResponse>(`/api/auth/verify?token=${token}`)

export const resendVerification = (email: string) =>
  api.post<MessageResponse>('/api/auth/resend-verification', { email })

export const forgotPassword = (email: string) =>
  api.post<MessageResponse>('/api/auth/forgot-password', { email })

export const resetPassword = (token: string, password: string) =>
  api.post<MessageResponse>('/api/auth/reset-password', { token, password })

export default api
