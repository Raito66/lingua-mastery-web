import { useState } from 'react'
import { useNavigate, Link, useLocation } from 'react-router-dom'
import { login, resendVerification } from '../api/auth'

export default function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const successMessage = (location.state as any)?.message as string | undefined
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [unverified, setUnverified] = useState(false)
  const [resendMsg, setResendMsg] = useState('')
  const [resending, setResending] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setUnverified(false)
    setResendMsg('')
    setLoading(true)
    try {
      const res = await login(email, password)
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('email', res.data.email)
      navigate('/books')
    } catch (err: any) {
      const msg = err.response?.data?.message ?? ''
      if (msg === 'EMAIL_NOT_VERIFIED') {
        setUnverified(true)
      } else if ([400, 401].includes(err.response?.status)) {
        setError('Email 或密碼錯誤')
      } else {
        setError(msg || '連不上伺服器，請稍後再試')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleResend = async () => {
    setResending(true)
    setResendMsg('')
    try {
      await resendVerification(email)
      setResendMsg('驗證信已重新寄出，請查收信箱')
    } catch {
      setResendMsg('寄送失敗，請稍後再試')
    } finally {
      setResending(false)
    }
  }

  return (
    <div className="min-h-screen bg-page flex items-center justify-center">
      <div className="bg-card p-8 rounded-2xl shadow-md w-full max-w-sm">
        <h1 className="text-2xl font-bold text-center text-ink mb-2">LinguaMastery</h1>
        <p className="text-center text-ink-mute text-sm mb-6">登入帳號</p>

        {successMessage && (
          <div className="bg-ok/10 border border-ok/30 rounded-lg p-3 mb-4 text-sm text-ok text-center">
            ✅ {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-ink-soft mb-1">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-ink-soft mb-1">密碼</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full border border-line rounded-lg px-3 py-2 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="••••••"
              />
              <button
                type="button"
                onClick={() => setShowPassword(v => !v)}
                aria-label={showPassword ? '隱藏密碼' : '顯示密碼'}
                className="absolute inset-y-0 right-0 px-3 flex items-center text-ink-mute hover:text-ink"
              >
                {showPassword ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/>
                    <line x1="1" y1="1" x2="23" y2="23"/>
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                  </svg>
                )}
              </button>
            </div>
          </div>

          {error && <p className="text-bad text-sm">{error}</p>}

          {unverified && (
            <div className="bg-gold/10 border border-gold/30 rounded-lg p-3 text-sm">
              <p className="text-gold font-medium">Email 尚未驗證</p>
              <p className="text-gold text-xs mt-1">請查收 {email} 的驗證信</p>
              <button
                type="button"
                onClick={handleResend}
                disabled={resending}
                className="mt-2 text-primary-light text-xs hover:underline disabled:opacity-50"
              >
                {resending ? '寄送中...' : '重新寄送驗證信'}
              </button>
              {resendMsg && <p className="text-ok text-xs mt-1">{resendMsg}</p>}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary hover:bg-primary-hover text-white font-medium py-2 rounded-lg text-sm transition disabled:opacity-50"
          >
            {loading ? '登入中...' : '登入'}
          </button>
        </form>

        <div className="flex justify-between items-center mt-4">
          <p className="text-sm text-ink-mute">
            還沒有帳號？{' '}
            <Link to="/register" className="text-primary-light hover:underline">註冊</Link>
          </p>
          <Link to="/forgot-password" className="text-sm text-ink-mute hover:text-ink hover:underline">
            忘記密碼
          </Link>
        </div>
      </div>
    </div>
  )
}
