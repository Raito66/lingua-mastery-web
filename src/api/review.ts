import api from './auth'
import type { Creature, Word } from './words'

export interface BookReviewStats {
  bookId: number
  bookName: string
  dueCount: number
  newCount: number
}

export interface ReviewResult {
  before: Creature
  after: Creature
}

export const getReviewStats = () => api.get<BookReviewStats[]>('/api/review/stats')
/** keepGoing：今天的都做完後，再多拿一些新單字 */
export const getReviewWords = (bookId: number, keepGoing = false) =>
  api.get<Word[]>(`/api/review/${bookId}`, { params: { keepGoing } })
export const submitReview = (wordId: number, correct: boolean) =>
  api.post<ReviewResult>('/api/review/result', { wordId, correct })
