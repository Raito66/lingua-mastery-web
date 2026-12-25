import api from './auth'

export interface StreakResponse {
  streak: number
  todayCount: number
  /** 今天背了幾個不同的單字 */
  todayWords: number
  /** 其中第一次學的 */
  todayNewWords: number
}

export interface BookStatsResponse {
  totalWords: number
  totalStudied: number
  totalCorrect: number
  accuracy: number
  notLearned: number
  learning: number
  familiar: number
  mastered: number
}

export const getStreak = () => api.get<StreakResponse>('/api/stats/streak')
export const getBookStats = (bookId: number) => api.get<BookStatsResponse>(`/api/stats/book/${bookId}`)
