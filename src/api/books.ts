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
  source: string
  added: boolean
}

export const getBooks = () => api.get<WordBook[]>('/api/books')

export const createBook = (name: string, language: 'JAPANESE' | 'ENGLISH') =>
  api.post<WordBook>('/api/books', { name, language })

export const updateBook = (id: number, name: string, language: 'JAPANESE' | 'ENGLISH') =>
  api.put<WordBook>(`/api/books/${id}`, { name, language })

export const getBuiltinBooks = () => api.get<BuiltinBook[]>('/api/books/builtin')

export const addBuiltinBook = (key: string) => api.post<WordBook>(`/api/books/builtin/${key}`)

export const deleteBook = (id: number) => api.delete(`/api/books/${id}`)
