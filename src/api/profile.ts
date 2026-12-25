import type { AxiosResponse } from 'axios'
import api from './auth'

export interface ProfileResponse {
  email: string
  displayName: string | null
  dailyNewGoal: number
}

export interface NewTokenResponse {
  message: string
  token: string
}

export const getProfile = () =>
  api.get<ProfileResponse>('/api/profile')

export const updateProfile = (displayName: string) =>
  api.put<ProfileResponse>('/api/profile', { displayName })

export const updateDailyGoal = (dailyNewGoal: number) =>
  api.put<ProfileResponse>('/api/profile/daily-goal', { dailyNewGoal })

/** 之前的登入都會失效，這台換成回傳的新 token 繼續 */
const keepSignedIn = async (request: Promise<AxiosResponse<NewTokenResponse>>) => {
  const account = localStorage.getItem('email')
  const response = await request
  // 等待時如果已經登出或換了帳號，就不能再變回原本的登入
  if (localStorage.getItem('token') && localStorage.getItem('email') === account) {
    localStorage.setItem('token', response.data.token)
  }
}

export const changePassword = (currentPassword: string, newPassword: string) =>
  keepSignedIn(api.put<NewTokenResponse>('/api/profile/password', { currentPassword, newPassword }))

export const logoutOthers = () =>
  keepSignedIn(api.post<NewTokenResponse>('/api/profile/logout-others'))
