import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import * as profile from '../api/profile'
import ProfilePage from './ProfilePage'

vi.mock('../api/profile')

beforeEach(async () => {
  vi.mocked(profile.getProfile).mockResolvedValue({
    data: { email: 'me@example.test', displayName: '測試員', dailyNewGoal: 10 },
  } as Awaited<ReturnType<typeof profile.getProfile>>)
  render(<ProfilePage />, { wrapper: MemoryRouter })
  fireEvent.click(await screen.findByRole('button', { name: /登出其他裝置/ }))
})

afterEach(() => {
  cleanup()
  vi.resetAllMocks()
})

test('登出其他裝置：確認後送出一次並顯示成功，連點不會重複送', async () => {
  vi.mocked(profile.logoutOthers).mockResolvedValue()

  const confirm = screen.getByRole('button', { name: '確認登出' })
  fireEvent.click(confirm)
  fireEvent.click(confirm)

  expect(await screen.findByText(/其他裝置都已登出/)).toBeTruthy()
  expect(profile.logoutOthers).toHaveBeenCalledOnce()
})

test('登出其他裝置：按取消不會送出', () => {
  fireEvent.click(screen.getByRole('button', { name: '取消' }))

  expect(profile.logoutOthers).not.toHaveBeenCalled()
  expect(screen.queryByRole('button', { name: '確認登出' })).toBeNull()
})

test('登出其他裝置：失敗時顯示訊息', async () => {
  vi.mocked(profile.logoutOthers).mockRejectedValue(new Error('offline'))

  fireEvent.click(screen.getByRole('button', { name: '確認登出' }))

  expect(await screen.findByText('登出失敗，請稍後再試')).toBeTruthy()
})
