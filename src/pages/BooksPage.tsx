import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getBooks, createBook, updateBook, deleteBook } from '../api/books'
import { getReviewStats } from '../api/review'
import { getStreak } from '../api/stats'
import Flag from '../components/Flag'
import type { WordBook } from '../api/books'
import type { BookReviewStats } from '../api/review'
import type { StreakResponse } from '../api/stats'

export default function BooksPage() {
  const navigate = useNavigate()
  const email = localStorage.getItem('email')

  const [books, setBooks] = useState<WordBook[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [newName, setNewName] = useState('')
  const [newLanguage, setNewLanguage] = useState<'JAPANESE' | 'ENGLISH'>('JAPANESE')
  const [creating, setCreating] = useState(false)
  const [editingBook, setEditingBook] = useState<WordBook | null>(null)
  const [editName, setEditName] = useState('')
  const [editLanguage, setEditLanguage] = useState<'JAPANESE' | 'ENGLISH'>('JAPANESE')
  const [saving, setSaving] = useState(false)
  const [reviewStats, setReviewStats] = useState<BookReviewStats[]>([])
  const [streak, setStreak] = useState<StreakResponse>({ streak: 0, todayCount: 0, todayWords: 0, todayNewWords: 0 })

  const fetchBooks = async () => {
    try {
      const [booksRes, statsRes, streakRes] = await Promise.all([getBooks(), getReviewStats(), getStreak()])
      setBooks(booksRes.data)
      setReviewStats(statsRes.data)
      setStreak(streakRes.data)
      setLoadError(false)
    } catch {
      setLoadError(true)
    } finally {
      setLoading(false)
    }
  }

  const getHungryCount = (bookId: number) =>
    reviewStats.find((r) => r.bookId === bookId)?.dueCount ?? 0

  const getReviewCount = (bookId: number) => {
    const s = reviewStats.find((r) => r.bookId === bookId)
    return s ? s.dueCount + s.newCount : 0
  }

  useEffect(() => {
    fetchBooks()
  }, [])

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newName.trim()) return
    setCreating(true)
    try {
      await createBook(newName.trim(), newLanguage)
      setNewName('')
      setNewLanguage('JAPANESE')
      setShowModal(false)
      fetchBooks()
    } finally {
      setCreating(false)
    }
  }

  const handleEdit = (book: WordBook) => {
    setEditingBook(book)
    setEditName(book.name)
    setEditLanguage(book.language)
  }

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingBook || !editName.trim()) return
    setSaving(true)
    try {
      await updateBook(editingBook.id, editName.trim(), editLanguage)
      setEditingBook(null)
      fetchBooks()
    } catch {
      alert('儲存失敗，請稍後再試')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id: number, name: string) => {
    if (!confirm(`確定刪除「${name}」？`)) return
    try {
      await deleteBook(id)
      setBooks((prev) => prev.filter((b) => b.id !== id))
    } catch {
      alert('刪除失敗，請稍後再試')
    }
  }

  const languageLabel = (lang: string) =>
    lang === 'JAPANESE' ? '日文' : '英文'

  return (
    <div className="min-h-screen bg-page">
      <header className="bg-card border-b px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-ink">LinguaMastery</h1>
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/stats')} className="text-sm text-ink-mute hover:underline">
            統計
          </button>
          <button
            onClick={() => navigate('/profile')}
            className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold hover:bg-primary-hover transition select-none"
            title={email ?? ''}
          >
            {(email ?? '?').split('@')[0].slice(0, 2).toUpperCase()}
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-6 bg-card rounded-xl border px-5 py-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🔥</span>
            <div>
              <p className="text-lg font-bold text-ink leading-none">{streak.streak}</p>
              <p className="text-xs text-ink-mute whitespace-nowrap">連續天數</p>
            </div>
          </div>
          <div className="w-px h-8 bg-raised" />
          <div>
            <p className="text-lg font-bold text-ink leading-none">{streak.todayWords}</p>
            <p className="text-xs text-ink-mute whitespace-nowrap">今日單字</p>
          </div>
          {streak.streak === 0 && streak.todayCount === 0 && (
            <p className="text-sm text-ink-mute ml-auto">今天還沒練習，加油！</p>
          )}
          {streak.todayCount > 0 && (
            <p className="text-sm text-ok ml-auto whitespace-nowrap">
              {streak.todayNewWords > 0 ? `新學了 ${streak.todayNewWords} 個 👏` : '今天已練習 ✓'}
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-3 justify-between items-center mb-6 whitespace-nowrap">
          <h2 className="text-xl font-semibold text-ink">我的單字本</h2>
          <div className="flex gap-2">
            <button
              onClick={() => navigate('/library')}
              className="border border-primary text-primary-light hover:bg-primary/20 text-sm font-medium px-4 py-2 rounded-lg transition"
            >
              單字庫
            </button>
            <button
              onClick={() => setShowModal(true)}
              className="bg-primary hover:bg-primary-hover text-white text-sm font-medium px-4 py-2 rounded-lg transition"
            >
              + 新增單字本
            </button>
          </div>
        </div>

        {loading ? (
          <p className="text-center text-ink-mute mt-20">載入中...</p>
        ) : loadError ? (
          <div className="text-center mt-20 text-ink-mute">
            <p>載入失敗，請檢查網路後再試</p>
            <button onClick={() => { setLoading(true); fetchBooks() }} className="mt-1 px-4 py-3 text-sm text-primary-light hover:underline">
              重試
            </button>
          </div>
        ) : books.length === 0 ? (
          <div className="text-center mt-20 text-ink-mute">
            <p className="text-4xl mb-3">📚</p>
            <p>還沒有單字本</p>
            <button onClick={() => navigate('/library')} className="mt-3 text-sm text-primary-light hover:underline">
              到單字庫挑一本開始
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {books.map((book) => (
              <div
                key={book.id}
                className="bg-card rounded-xl border px-5 py-4 flex flex-wrap gap-y-3 justify-between items-center hover:shadow-sm transition"
              >
                <div>
                  <p className="font-medium text-ink">{book.name}</p>
                  <p className="text-sm text-ink-mute mt-0.5">
                    <Flag language={book.language} /> {languageLabel(book.language)} · {book.wordCount} 個單字
                    {getHungryCount(book.id) > 0 && (
                      <span className="text-hot"> · 🍖 {getHungryCount(book.id)} 隻餓了</span>
                    )}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 items-center whitespace-nowrap">
                  <button
                    onClick={() => navigate(`/books/${book.id}/study`)}
                    className="bg-raised hover:bg-line text-ink-soft rounded-lg px-3 py-1.5 text-sm transition"
                  >
                    閃卡
                  </button>
                  <button
                    onClick={() => navigate(`/books/${book.id}/quiz`)}
                    className="bg-raised hover:bg-line text-ink-soft rounded-lg px-3 py-1.5 text-sm transition"
                  >
                    選擇題
                  </button>
                  <button
                    onClick={() => navigate(`/books/${book.id}/review`)}
                    className="bg-primary hover:bg-primary-hover text-white flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm transition"
                  >
                    複習
                    {getReviewCount(book.id) > 0 && (
                      <span className="bg-white/20 text-xs font-bold px-1.5 rounded-full">
                        {getReviewCount(book.id)}
                      </span>
                    )}
                  </button>
                  <button
                    onClick={() => navigate(`/books/${book.id}/collection`)}
                    className="bg-raised hover:bg-line text-ink-soft rounded-lg px-3 py-1.5 text-sm transition"
                  >
                    圖鑑
                  </button>
                  <button
                    onClick={() => navigate(`/books/${book.id}/words`)}
                    className="bg-raised hover:bg-line text-ink-soft rounded-lg px-3 py-1.5 text-sm transition"
                  >
                    單字
                  </button>
                  <button
                    onClick={() => handleEdit(book)}
                    className="text-ink-mute hover:bg-raised rounded-lg px-3 py-1.5 text-sm transition"
                  >
                    編輯
                  </button>
                  <button
                    onClick={() => handleDelete(book.id, book.name)}
                    className="text-bad hover:bg-raised rounded-lg px-3 py-1.5 text-sm transition"
                  >
                    刪除
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {editingBook && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-card rounded-2xl shadow-xl p-6 w-full max-w-sm mx-4">
            <h3 className="text-lg font-semibold text-ink mb-4">編輯單字本</h3>
            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-ink-soft mb-1">名稱</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  required
                  className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-soft mb-1">語言</label>
                <select
                  value={editLanguage}
                  onChange={(e) => setEditLanguage(e.target.value as 'JAPANESE' | 'ENGLISH')}
                  className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="JAPANESE">日文</option>
                  <option value="ENGLISH">英文</option>
                </select>
              </div>
              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setEditingBook(null)}
                  className="flex-1 border border-line text-ink-soft text-sm font-medium py-2 rounded-lg hover:bg-raised transition"
                >
                  取消
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="flex-1 bg-primary hover:bg-primary-hover text-white text-sm font-medium py-2 rounded-lg transition disabled:opacity-50"
                >
                  {saving ? '儲存中...' : '儲存'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-card rounded-2xl shadow-xl p-6 w-full max-w-sm mx-4 max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-semibold text-ink mb-4">新增單字本</h3>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-ink-soft mb-1">名稱</label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  required
                  placeholder="例如：JLPT N1、多益必考"
                  className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-ink-soft mb-1">語言</label>
                <select
                  value={newLanguage}
                  onChange={(e) => setNewLanguage(e.target.value as 'JAPANESE' | 'ENGLISH')}
                  className="w-full border border-line rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="JAPANESE">日文</option>
                  <option value="ENGLISH">英文</option>
                </select>
              </div>
              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 border border-line text-ink-soft text-sm font-medium py-2 rounded-lg hover:bg-raised transition"
                >
                  取消
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="flex-1 bg-primary hover:bg-primary-hover text-white text-sm font-medium py-2 rounded-lg transition disabled:opacity-50"
                >
                  {creating ? '新增中...' : '新增'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
