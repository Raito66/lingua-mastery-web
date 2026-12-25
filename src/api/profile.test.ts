import { beforeEach, expect, test } from 'vitest'
import api from './auth'
import { changePassword, logoutOthers } from './profile'

/** 假的伺服器：回傳新的 token，回應前先做 [whileWaiting] */
const serve = (whileWaiting = () => {}) => {
  api.defaults.adapter = async (config) => {
    whileWaiting()
    return { data: { message: 'ok', token: 'new' }, status: 200, statusText: '', headers: {}, config }
  }
}

beforeEach(() => {
  localStorage.clear()
  localStorage.setItem('token', 'old')
  localStorage.setItem('email', 'me@example.test')
})

test.each([
  ['登出其他裝置', logoutOthers],
  ['改密碼', () => changePassword('OldPassw0rd', 'NewPassw0rd')],
])('%s：這台換成新的 token；等待時登出或換帳號就不換', async (_name, send) => {
  serve()
  await send()
  expect(localStorage.getItem('token')).toBe('new')

  serve(() => localStorage.setItem('token', 'renewed')) // 同時有別的請求換發了 token，那個也已經失效
  await send()
  expect(localStorage.getItem('token')).toBe('new')

  serve(() => {
    localStorage.setItem('token', 'other')
    localStorage.setItem('email', 'other@example.test')
  })
  await send()
  expect(localStorage.getItem('token')).toBe('other')

  serve(() => localStorage.clear())
  await send()
  expect(localStorage.getItem('token')).toBeNull()
})
