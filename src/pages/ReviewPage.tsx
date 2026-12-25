import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getReviewWords, submitReview } from '../api/review'
import { getBooks } from '../api/books'
import type { Word } from '../api/words'
import type { WordBook } from '../api/books'
import { STAGES, feedMessage } from '../utils/creature'
import { langMap, speak } from '../utils/tts'

type Phase = 'loading' | 'empty' | 'question' | 'answer' | 'done'

export default function ReviewPage() {
  const { bookId } = useParams<{ bookId: string }>()
  const navigate = useNavigate()
  const id = Number(bookId)

  const [book, setBook] = useState<WordBook | null>(null)
  const [words, setWords] = useState<Word[]>([])
  const [index, setIndex] = useState(0)
  const [phase, setPhase] = useState<Phase>('loading')
  const [correct, setCorrect] = useState(0)
  const [wrong, setWrong] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState('')
  const [evolved, setEvolved] = useState<string[]>([])

  useEffect(() => {
    const load = async () => {
      try {
        const [booksRes, reviewRes] = await Promise.all([getBooks(), getReviewWords(id)])
        const found = booksRes.data.find((b) => b.id === id)
        if (!found) { navigate('/books'); return }
        setBook(found)
        if (reviewRes.data.length === 0) {
          setPhase('empty')
        } else {
          setWords(reviewRes.data)
          setPhase('question')
        }
      } catch {
        navigate('/books')
      }
    }
    load()
  }, [id])

  const currentWord = words[index]
  const total = words.length

  // 每次進入 question 階段自動朗讀
  useEffect(() => {
    if (phase === 'question' && currentWord && book) {
      speak(currentWord.word, book.language)
    }
  }, [index, phase])

  const handleAnswer = async (isCorrect: boolean) => {
    if (submitting) return
    setSubmitting(true)
    try {
      const { data } = await submitReview(currentWord.id, isCorrect)
      const text = feedMessage(currentWord, data, isCorrect)
      setMessage(text)
      if (data.after.stage > data.before.stage) setEvolved((list) => [...list, text])
    } catch {
      setMessage('') // 進度丟失不中斷流程
    } finally {
      setSubmitting(false)
    }
    if (isCorrect) setCorrect((c) => c + 1)
    else setWrong((w) => w + 1)

    if (index + 1 >= total) {
      setPhase('done')
    } else {
      setIndex((i) => i + 1)
      setPhase('question')
    }
  }

  // 載入中
  if (phase === 'loading') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-400">載入複習清單...</p>
      </div>
    )
  }

  // 今日無待複習
  if (phase === 'empty') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-md p-8 w-full max-w-sm mx-4 text-center">
          <p className="text-4xl mb-4">🎉</p>
          <h2 className="text-xl font-bold text-gray-800 mb-2">今日複習已完成！</h2>
          <p className="text-gray-400 text-sm mb-6">這本單字本沒有待複習的單字，明天再來吧</p>
          <button
            onClick={() => navigate('/books')}
            className="w-full bg-blue-600 text-white text-sm font-medium py-2 rounded-lg"
          >
            回單字本
          </button>
        </div>
      </div>
    )
  }

  // 完成
  if (phase === 'done') {
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-md p-8 w-full max-w-sm mx-4 text-center">
          <p className="text-4xl mb-4">
            {accuracy >= 80 ? '🧠' : accuracy >= 50 ? '💪' : '📖'}
          </p>
          <h2 className="text-xl font-bold text-gray-800 mb-1">今日複習完成！</h2>
          <p className="text-gray-400 text-sm mb-6">下次複習排程已依答題結果自動更新</p>

          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-2xl font-bold text-gray-800">{total}</p>
              <p className="text-xs text-gray-400 mt-1">總題數</p>
            </div>
            <div className="bg-green-50 rounded-xl p-3">
              <p className="text-2xl font-bold text-green-600">{correct}</p>
              <p className="text-xs text-gray-400 mt-1">答對</p>
            </div>
            <div className="bg-red-50 rounded-xl p-3">
              <p className="text-2xl font-bold text-red-400">{wrong}</p>
              <p className="text-xs text-gray-400 mt-1">答錯</p>
            </div>
          </div>

          {evolved.length > 0 && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-6 text-sm text-amber-800 space-y-1">
              {evolved.map((text, i) => <p key={i}>{text}</p>)}
            </div>
          )}

          <p className="text-3xl font-bold text-blue-600 mb-1">{accuracy}%</p>
          <p className="text-sm text-gray-400 mb-6">正確率</p>

          <button
            onClick={() => navigate(`/books/${id}/collection`)}
            className="w-full bg-amber-500 hover:bg-amber-600 text-white text-sm font-medium py-2 rounded-lg transition mb-2"
          >
            看圖鑑
          </button>
          <button
            onClick={() => navigate('/books')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 rounded-lg transition"
          >
            回單字本
          </button>
        </div>
      </div>
    )
  }

  if (!currentWord) return null

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b px-6 py-4 flex justify-between items-center">
        <button onClick={() => navigate('/books')} className="text-gray-400 hover:text-gray-600 text-sm">
          ← 離開
        </button>
        <div className="text-center">
          <p className="text-sm font-medium text-gray-700">{book?.name}</p>
          <p className="text-xs text-blue-500">SRS 複習</p>
        </div>
        <p className="text-sm text-gray-400">{index + 1} / {total}</p>
      </header>

      <div className="bg-gray-200 h-1">
        <div
          className="bg-blue-500 h-1 transition-all"
          style={{ width: `${((index + 1) / total) * 100}%` }}
        />
      </div>

      <main className="max-w-2xl mx-auto px-4 py-6 flex flex-col items-center">
        {/* 生物放在卡片外，避免被誤認為單字的插圖 */}
        <div className="w-full flex items-center gap-3 mb-4 h-12">
          <span className="text-4xl">{currentWord.creature.emoji}</span>
          <div className="min-w-0 text-sm">
            <p className="text-gray-400">
              {currentWord.creature.stage === 0
                ? '會孵出什麼呢？'
                : `${STAGES[currentWord.creature.stage]}${currentWord.creature.hungry ? ' · 🍖 餓了' : ''}`}
            </p>
            <p className="text-amber-600 truncate" aria-live="polite">{message}</p>
          </div>
        </div>
        <div className="bg-white rounded-2xl shadow-md w-full p-8 md:p-12 text-center mb-6 min-h-52 md:min-h-80 flex flex-col items-center justify-center">
          <p lang={langMap[currentWord.language]} className="text-3xl md:text-5xl font-bold text-gray-800 mb-2">{currentWord.word}</p>
          {currentWord.reading && (
            <p className="text-lg text-gray-400 mb-2">{currentWord.reading}</p>
          )}
          <button
            onClick={() => speak(currentWord.word, book?.language ?? 'ENGLISH')}
            className="mt-1 text-gray-300 hover:text-blue-400 transition text-xl"
            title="播放發音"
          >
            🔊
          </button>

          {phase === 'answer' && (
            <div className="mt-4 pt-4 border-t w-full">
              <p className="text-xl text-gray-700 font-medium">{currentWord.translation}</p>
              {currentWord.example && (
                <p lang={langMap[currentWord.language]} className="text-sm text-gray-400 mt-2 italic">{currentWord.example}</p>
              )}
            </div>
          )}
        </div>

        {phase === 'question' ? (
          <button
            onClick={() => setPhase('answer')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 rounded-xl text-sm transition"
          >
            顯示答案
          </button>
        ) : (
          <div className="flex gap-3 w-full">
            <button
              onClick={() => handleAnswer(false)}
              disabled={submitting}
              className="flex-1 bg-red-50 hover:bg-red-100 text-red-500 font-medium py-3 rounded-xl text-sm transition border border-red-200"
            >
              ✗ 不會
            </button>
            <button
              onClick={() => handleAnswer(true)}
              disabled={submitting}
              className="flex-1 bg-green-50 hover:bg-green-100 text-green-600 font-medium py-3 rounded-xl text-sm transition border border-green-200"
            >
              ✓ 會了
            </button>
          </div>
        )}
      </main>
    </div>
  )
}
