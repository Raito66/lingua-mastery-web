import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, expect, test, vi } from 'vitest'
import { getBooks } from '../api/books'
import { getReviewStats } from '../api/review'
import { getStreak } from '../api/stats'
import BooksPage from './BooksPage'

vi.mock('../api/books')
vi.mock('../api/review')
vi.mock('../api/stats')

afterEach(cleanup)

test('網路或伺服器出錯時維持登入，可以重試', async () => {
  localStorage.setItem('token', 'mine')
  vi.mocked(getReviewStats).mockResolvedValue({ data: [] } as unknown as Awaited<ReturnType<typeof getReviewStats>>)
  vi.mocked(getStreak).mockResolvedValue({
    data: { streak: 0, todayCount: 0, todayWords: 0, todayNewWords: 0 },
  } as Awaited<ReturnType<typeof getStreak>>)
  vi.mocked(getBooks)
    .mockRejectedValueOnce(new Error('offline'))
    .mockResolvedValue({
      data: [{ id: 1, name: '我的測試本', language: 'JAPANESE', wordCount: 3 }],
    } as Awaited<ReturnType<typeof getBooks>>)

  render(<BooksPage />, { wrapper: MemoryRouter })
  fireEvent.click(await screen.findByRole('button', { name: '重試' }))

  expect(await screen.findByText('我的測試本')).toBeTruthy()
  expect(localStorage.getItem('token')).toBe('mine')
})
