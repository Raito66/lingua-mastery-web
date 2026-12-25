import api from './auth'

export interface ProfileResponse {
  email: string
  displayName: string | null
  dailyNewGoal: number
}

export interface PasswordChangedResponse {
  message: string
  token: string
}

export const getProfile = () =>
  api.get<ProfileResponse>('/api/profile')

export const updateProfile = (displayName: string) =>
  api.put<ProfileResponse>('/api/profile', { displayName })

export const updateDailyGoal = (dailyNewGoal: number) =>
  api.put<ProfileResponse>('/api/profile/daily-goal', { dailyNewGoal })

export const changePassword = (currentPassword: string, newPassword: string) =>
  api.put<PasswordChangedResponse>('/api/profile/password', { currentPassword, newPassword })
