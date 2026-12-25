import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getStats } from '../api/study'
import type { StatsResponse } from '../api/study'

export default function StatsPage() {
  const navigate = useNavigate()
  const email = localStorage.getItem('email')

  const [stats, setStats] = useState<StatsResponse | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getStats()
      .then((res) => setStats(res.data))
      .catch(() => navigate('/books'))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="min-h-screen bg-page">
      <header className="bg-card border-b px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/books')} className="text-ink-mute hover:text-ink text-sm">
            ← 返回
          </button>
          <h1 className="text-xl font-bold text-ink">學習統計</h1>
        </div>
        <span className="text-sm text-ink-mute">{email}</span>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-10">
        {loading ? (
          <p className="text-center text-ink-mute mt-20">載入中...</p>
        ) : !stats ? null : (
          <>
            {/* 正確率圓圈 */}
            <div className="bg-card rounded-2xl shadow-sm p-8 text-center mb-4">
              <p className="text-6xl font-bold text-primary-light">{stats.accuracy}%</p>
              <p className="text-ink-mute mt-2 text-sm">整體正確率</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card rounded-2xl shadow-sm p-6 text-center">
                <p className="text-3xl font-bold text-ink">{stats.totalStudied}</p>
                <p className="text-sm text-ink-mute mt-1">總學習次數</p>
              </div>
              <div className="bg-card rounded-2xl shadow-sm p-6 text-center">
                <p className="text-3xl font-bold text-ok">{stats.totalCorrect}</p>
                <p className="text-sm text-ink-mute mt-1">答對次數</p>
              </div>
            </div>

            {stats.totalStudied === 0 && (
              <p className="text-center text-ink-mute mt-8 text-sm">
                還沒有學習紀錄，快去測驗吧！
              </p>
            )}
          </>
        )}
      </main>
    </div>
  )
}
