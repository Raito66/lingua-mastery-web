import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { addBuiltinBook, getBuiltinBooks, previewBuiltinBook } from '../api/books'
import type { BuiltinBook, BuiltinWord } from '../api/books'
import Flag from '../components/Flag'
import { langMap } from '../utils/tts'

const FILTERS = [
  { value: 'ALL', label: '全部' },
  { value: 'JAPANESE', label: '日文' },
  { value: 'ENGLISH', label: '英文' },
] as const

export default function LibraryPage() {
  const navigate = useNavigate()
  const [books, setBooks] = useState<BuiltinBook[] | null>(null)
  const [error, setError] = useState(false)
  const [filter, setFilter] = useState<(typeof FILTERS)[number]['value']>('ALL')
  const [openKey, setOpenKey] = useState<string | null>(null)
  const [previews, setPreviews] = useState<Record<string, BuiltinWord[]>>({})
  const [addingKey, setAddingKey] = useState<string | null>(null)

  useEffect(() => {
    getBuiltinBooks()
      .then((res) => setBooks(res.data))
      .catch(() => setError(true))
  }, [])

  const togglePreview = async (key: string) => {
    if (openKey === key) { setOpenKey(null); return }
    setOpenKey(key)
    if (previews[key]) return
    try {
      const { data } = await previewBuiltinBook(key)
      setPreviews((prev) => ({ ...prev, [key]: data }))
    } catch {
      setOpenKey((open) => (open === key ? null : open))
      alert('預覽載入失敗，請稍後再試')
    }
  }

  const handleAdd = async (key: string) => {
    setAddingKey(key)
    try {
      await addBuiltinBook(key)
      setBooks((prev) => prev && prev.map((b) => (b.key === key ? { ...b, added: true } : b)))
    } catch (err) {
      const message = (err as { response?: { data?: { message?: string } } }).response?.data?.message
      alert(message ?? '加入失敗，請稍後再試')
      getBuiltinBooks().then((res) => setBooks(res.data)).catch(() => {}) // 可能已在別的分頁加入過
    } finally {
      setAddingKey(null)
    }
  }

  const visible = (books ?? []).filter((b) => filter === 'ALL' || b.language === filter)

  return (
    <div className="min-h-screen bg-page">
      <header className="bg-card border-b px-6 py-4 flex items-center gap-3">
        <button onClick={() => navigate('/books')} className="text-ink-mute hover:text-ink text-sm">
          ← 返回
        </button>
        <h1 className="text-lg font-semibold text-ink">單字庫</h1>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <p className="text-sm text-ink-mute mb-4">挑一本加入，就會變成你自己的單字本，可以自由增刪單字。每個單字都有例句和中文翻譯。</p>

        <div className="flex gap-2 mb-6">
          {FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`text-sm px-3 py-1.5 rounded-full border transition ${
                filter === f.value
                  ? 'bg-primary border-primary text-white'
                  : 'bg-card border-line text-ink-soft hover:bg-raised'
              }`}
            >
              {f.value !== 'ALL' && <><Flag language={f.value} /> </>}{f.label}
            </button>
          ))}
        </div>

        {error ? (
          <p className="text-center text-ink-mute mt-20">載入失敗，請重新整理頁面</p>
        ) : !books ? (
          <p className="text-center text-ink-mute mt-20">載入中...</p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 items-start">
            {visible.map((b) => (
              <div key={b.key} className="bg-card rounded-xl border p-5">
                <div className="flex justify-between items-start gap-3">
                  <div>
                    <p className="font-medium text-ink">
                      <Flag language={b.language} /> {b.name}
                    </p>
                    <p className="text-sm text-ink-mute mt-0.5">{b.wordCount.toLocaleString()} 個單字</p>
                  </div>
                  {b.added ? (
                    <span className="text-sm text-ok whitespace-nowrap py-1.5">已加入 ✓</span>
                  ) : (
                    <button
                      onClick={() => handleAdd(b.key)}
                      disabled={addingKey !== null}
                      className="bg-primary hover:bg-primary-hover text-white text-sm font-medium px-4 py-1.5 rounded-lg transition whitespace-nowrap disabled:opacity-50"
                    >
                      {addingKey === b.key ? '加入中...' : '加入'}
                    </button>
                  )}
                </div>
                <p className="text-sm text-ink-soft mt-3">{b.description}</p>
                <button
                  onClick={() => togglePreview(b.key)}
                  aria-expanded={openKey === b.key}
                  className="text-sm text-primary-light hover:underline mt-3"
                >
                  {openKey === b.key ? '收起預覽' : '預覽單字'}
                </button>
                {openKey === b.key && (
                  previews[b.key] ? (
                    <ul className="mt-3 border-t divide-y max-h-72 overflow-y-auto">
                      {previews[b.key].map((w) => (
                        <li key={w.word} className="py-2 flex justify-between gap-4 text-sm">
                          <span lang={langMap[b.language]} className="text-ink">
                            {w.word}
                            {w.reading && <span className="text-ink-mute ml-2">{w.reading}</span>}
                          </span>
                          <span className="text-ink-mute text-right">{w.translation}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-sm text-ink-mute mt-3">載入中...</p>
                  )
                )}
                <p className="text-xs text-ink-mute mt-3">
                  來源：{b.source}
                  {(b.links ?? []).map((l) => (
                    <span key={l.url}>
                      {' · '}
                      <a href={l.url} target="_blank" rel="noreferrer" className="text-primary-light hover:underline">
                        {l.label}
                      </a>
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>
        )}

        <p className="text-xs text-ink-mute mt-8">
          級別僅供參考。日檢與多益官方都沒有公布單字表，本站與主辦單位無關。
        </p>
      </main>
    </div>
  )
}
