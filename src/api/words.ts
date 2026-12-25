import api from './auth'

export interface Creature {
  emoji: string
  stage: number // 0=蛋 1=幼體 2=成體 3=傳說
  hungry: boolean // 已到複習日
}

export interface Word {
  id: number
  word: string
  reading: string | null
  translation: string
  example: string | null
  level: string | null
  language: 'JAPANESE' | 'ENGLISH'
  createdAt: string
  proficiencyLevel: number // 0=未學習 1=學習中 2=已熟悉 3=已精通
  creature: Creature
}

export interface WordRequest {
  word: string
  reading: string
  translation: string
  example: string
  level: string | null
  language: 'JAPANESE' | 'ENGLISH'
}

export const getWords = (bookId: number) =>
  api.get<Word[]>(`/api/books/${bookId}/words`)

export const createWord = (bookId: number, data: WordRequest) =>
  api.post<Word>(`/api/books/${bookId}/words`, data)

export const updateWord = (wordId: number, data: WordRequest) =>
  api.put<Word>(`/api/words/${wordId}`, data)

export const deleteWord = (wordId: number) =>
  api.delete(`/api/words/${wordId}`)

export const deleteWords = (ids: number[]) =>
  api.delete('/api/words/batch', { data: ids })

export interface ImportResult {
  total: number
  success: number
  failed: number
  errors: string[]
}

export const importWords = (bookId: number, file: File) => {
  const formData = new FormData()
  formData.append('file', file)
  return api.post<ImportResult>(`/api/books/${bookId}/words/import`, formData)
}
