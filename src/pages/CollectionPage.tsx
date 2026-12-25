import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getBooks } from '../api/books'
import type { WordBook } from '../api/books'
import { getWords } from '../api/words'
import type { Word } from '../api/words'
import { STAGES } from '../utils/creature'
import { langMap, speak } from '../utils/tts'

const STAGE_STYLES = [
  'bg-gray-50 border-gray-200',
  'bg-yellow-50 border-yellow-200',
  'bg-green-50 border-green-200',
  'bg-purple-50 border-purple-300',
]

export default function CollectionPage() {
  const { bookId } = useParams<{ bookId: string }>()
  const navigate = useNavigate()
  const id = Number(bookId)

  const [book, setBook] = useState<WordBook | null>(null)
  const [words, setWords] = useState<Word[]>([])

  useEffect(() => {
    Promise.all([getBooks(), getWords(id)])
      .then(([booksRes, wordsRes]) => {
        const found = booksRes.data.find((b) => b.id === id)
        if (!found) { navigate('/books'); return }
        // 餓的排最前面，其次是養得最大的，蛋放最後
        setWords([...wordsRes.data].sort((a, b) =>
          Number(b.creature.hungry) - Number(a.creature.hungry) || b.creature.stage - a.creature.stage))
        setBook(found)
      })
      .catch(() => navigate('/books'))
  }, [id, navigate])

  if (!book) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-400">載入圖鑑...</p>
      </div>
    )
  }

  const hatched = words.filter((w) => w.creature.stage > 0).length
  const hungry = words.filter((w) => w.creature.hungry).length

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b px-6 py-4 flex items-center gap-3">
        <button onClick={() => navigate('/books')} className="text-gray-400 hover:text-gray-600 text-sm">
          ← 返回
        </button>
        <h1 className="text-lg font-semibold text-gray-800">{book.name} 圖鑑</h1>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8">
        {words.length === 0 ? (
          <div className="text-center mt-20 text-gray-400">
            <p className="text-4xl mb-3">🥚</p>
            <p>新增單字，就會得到一顆蛋</p>
          </div>
        ) : (
          <>
            <div className="bg-white rounded-2xl border p-5 mb-4">
              <div className="flex justify-between items-baseline mb-2">
                <p className="text-sm text-gray-500">已孵化</p>
                <p className="text-sm text-gray-400">
                  <span className="text-2xl font-bold text-gray-800">{hatched}</span> / {words.length}
                </p>
              </div>
              <div className="bg-gray-100 rounded-full h-2">
                <div
                  className="bg-amber-400 h-2 rounded-full transition-all"
                  style={{ width: `${(hatched / words.length) * 100}%` }}
                />
              </div>
              <div className="grid grid-cols-4 gap-2 mt-4 text-center">
                {STAGES.map((name, stage) => (
                  <div key={name}>
                    <p className="font-bold text-gray-700">
                      {words.filter((w) => w.creature.stage === stage).length}
                    </p>
                    <p className="text-xs text-gray-400">{name}</p>
                  </div>
                ))}
              </div>
            </div>

            {(hungry > 0 || hatched < words.length) && (
              <button
                onClick={() => navigate(`/books/${id}/review`)}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 rounded-xl text-sm transition mb-6"
              >
                {hungry > 0 ? `🍖 ${hungry} 隻餓了，去餵食` : '🥚 去孵蛋'}
              </button>
            )}

            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
              {words.map((w) => (
                <button
                  key={w.id}
                  onClick={() => speak(w.word, book.language)}
                  title="播放發音"
                  className={`relative rounded-xl border p-3 text-center hover:shadow-sm transition ${STAGE_STYLES[w.creature.stage]}`}
                >
                  {w.creature.hungry && <span className="absolute top-1.5 right-2 text-sm" title="餓了">🍖</span>}
                  <p className="text-4xl mb-1">{w.creature.emoji}</p>
                  <p lang={langMap[w.language]} className="text-sm font-medium text-gray-800 truncate">{w.word}</p>
                  <p className="text-xs text-gray-400 truncate">{w.translation}</p>
                </button>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  )
}
