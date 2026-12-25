import { AxiosError, type AxiosAdapter } from 'axios'
import { beforeEach, expect, test } from 'vitest'
import api from './auth'

/** 假的伺服器：記下每次帶來的 Authorization，再回應指定的狀態和標頭 */
const serve = (reply: () => { status?: number; headers?: Record<string, string> }) => {
  const sent: unknown[] = []
  const adapter: AxiosAdapter = async (config) => {
    sent.push(config.headers.Authorization)
    const { status = 200, headers = {} } = reply()
    const response = { data: {}, status, statusText: '', headers, config }
    if (status >= 400) throw new AxiosError('failed', undefined, config, null, response)
    return response
  }
  api.defaults.adapter = adapter
  return sent
}

beforeEach(() => {
  localStorage.clear()
  localStorage.setItem('token', 'old')
})

test('伺服器換發的 token 會存起來，下次請求就用新的', async () => {
  let first = true
  const sent = serve(() => {
    const headers: Record<string, string> = first ? { 'x-new-token': 'new' } : {}
    first = false
    return { headers }
  })

  await api.get('/api/books')
  await api.get('/api/books')

  expect(sent).toEqual(['Bearer old', 'Bearer new'])
})

test('沒有換發時維持原本的 token', async () => {
  serve(() => ({}))
  await api.get('/api/books')
  expect(localStorage.getItem('token')).toBe('old')
})

test('請求還沒回來就登出，不會又變回登入', async () => {
  serve(() => {
    localStorage.removeItem('token')
    return { headers: { 'x-new-token': 'new' } }
  })
  await api.get('/api/books')
  expect(localStorage.getItem('token')).toBeNull()
})

test('請求還沒回來就改了密碼，不會蓋掉新的 token', async () => {
  serve(() => {
    localStorage.setItem('token', 'after-password-change')
    return { headers: { 'x-new-token': 'stale' } }
  })
  await api.get('/api/books')
  expect(localStorage.getItem('token')).toBe('after-password-change')
})

test('登入失效時清掉登入資料；登入失敗則保留', async () => {
  serve(() => ({ status: 401 }))
  await expect(api.post('/api/auth/login')).rejects.toThrow()
  expect(localStorage.getItem('token')).toBe('old')

  await expect(api.get('/api/books')).rejects.toThrow()
  expect(localStorage.getItem('token')).toBeNull()
})

test('舊 token 失效時，不會清掉別的分頁剛換好的登入', async () => {
  serve(() => {
    localStorage.setItem('token', 'from-other-tab')
    return { status: 401 }
  })
  await expect(api.get('/api/books')).rejects.toThrow()
  expect(localStorage.getItem('token')).toBe('from-other-tab')
})
