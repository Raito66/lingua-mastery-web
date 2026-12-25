import api from './auth'

export interface WordBook {
  id: number
  name: string
  language: 'JAPANESE' | 'ENGLISH'
  wordCount: number
  createdAt: string
}

/** 可一鍵加入的內建單字本；added 表示已經擁有 */
export interface BuiltinBook {
  key: string
  name: string
  language: 'JAPANESE' | 'ENGLISH'
  wordCount: number
  description: string
  source: string
  /** 出處與授權條款的連結 */
  links: { label: string; url: string }[]
  added: boolean
}

export interface BuiltinWord {
  word: string
  reading: string | null
  translation: string
  example: string | null
}

export const getBooks = () => api.get<WordBook[]>('/api/books')

export const createBook = (name: string, language: 'JAPANESE' | 'ENGLISH') =>
  api.post<WordBook>('/api/books', { name, language })

export const updateBook = (id: number, name: string, language: 'JAPANESE' | 'ENGLISH') =>
  api.put<WordBook>(`/api/books/${id}`, { name, language })

export const getBuiltinBooks = () => api.get<BuiltinBook[]>('/api/books/builtin')

/** 預覽前幾個單字 */
export const previewBuiltinBook = (key: string) =>
  api.get<BuiltinWord[]>(`/api/books/builtin/${key}/words`)

export const addBuiltinBook = (key: string) => api.post<WordBook>(`/api/books/builtin/${key}`)

export const deleteBook = (id: number) => api.delete(`/api/books/${id}`)
