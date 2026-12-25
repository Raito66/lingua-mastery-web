import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getReviewWords, submitReview } from '../api/review'
import { getBooks } from '../api/books'
import { getStreak } from '../api/stats'
import type { Word } from '../api/words'
import type { WordBook } from '../api/books'
import type { StreakResponse } from '../api/stats'
import { STAGES, feedMessage } from '../utils/creature'
import { langMap, speak } from '../utils/tts'
import Example from '../components/Example'

type Phase = 'loading' | 'empty' | 'question' | 'answer' | 'done'

/** 今天一共背了幾個單字 */
function TodaySummary() {
  const [today, setToday] = useState<StreakResponse | null>(null)

  useEffect(() => {
    getStreak().then((res) => setToday(res.data)).catch(() => {}) // 取不到就不顯示
  }, [])

  if (!today?.todayWords) return null
  return (
    <div className="bg-ok/10 border border-ok/30 rounded-xl p-3 mb-6 text-ok">
      <p className="text-sm">今天一共背了 <span className="text-2xl font-bold">{today.todayWords}</span> 個單字 👏</p>
      {today.todayNewWords > 0 && <p className="text-xs mt-1">其中 {today.todayNewWords} 個是新學的</p>}
    </div>
  )
}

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
  const [allLearned, setAllLearned] = useState(false)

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

  // 達成今日目標後還想背，再拿一批新單字
  const handleKeepGoing = async () => {
    setPhase('loading')
    try {
      const { data } = await getReviewWords(id, true)
      setWords(data)
      setIndex(0)
      setCorrect(0)
      setWrong(0)
      setMessage('')
      setEvolved([])
      setAllLearned(data.length === 0)
      setPhase(data.length === 0 ? 'empty' : 'question')
    } catch {
      navigate('/books')
    }
  }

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
      <div className="min-h-screen bg-page flex items-center justify-center">
        <p className="text-ink-mute">載入複習清單...</p>
      </div>
    )
  }

  // 今日無待複習
  if (phase === 'empty') {
    const noWords = book?.wordCount === 0
    return (
      <div className="min-h-screen bg-page flex items-center justify-center">
        <div className="bg-card rounded-2xl shadow-md p-8 w-full max-w-sm mx-4 text-center">
          <p className="text-4xl mb-4">{noWords ? '📚' : '🎉'}</p>
          <h2 className="text-xl font-bold text-ink mb-2">
            {noWords ? '這本單字本還沒有單字' : allLearned ? '這本的單字都學過了！' : '今日目標已完成！'}
          </h2>
          <p className="text-ink-mute text-sm mb-6">
            {noWords ? '新增單字後就可以開始背' : allLearned ? '接下來只要按時複習就好' : '可以休息，也可以繼續背新單字'}
          </p>
          <TodaySummary />
          {!noWords && !allLearned && (
            <button
              onClick={handleKeepGoing}
              className="w-full bg-primary hover:bg-primary-hover text-white text-sm font-medium py-2 rounded-lg transition mb-2"
            >
              繼續背單字
            </button>
          )}
          <button
            onClick={() => navigate('/books')}
            className="w-full bg-raised hover:bg-line text-ink text-sm font-medium py-2 rounded-lg transition"
          >
            回單字本
          </button>
          <button onClick={() => navigate('/profile')} className="mt-4 text-sm text-ink-mute hover:underline">
            調整每日目標
          </button>
        </div>
      </div>
    )
  }

  // 完成
  if (phase === 'done') {
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0
    return (
      <div className="min-h-screen bg-page flex items-center justify-center">
        <div className="bg-card rounded-2xl shadow-md p-8 w-full max-w-sm mx-4 text-center">
          <p className="text-4xl mb-4">
            {accuracy >= 80 ? '🧠' : accuracy >= 50 ? '💪' : '📖'}
          </p>
          <h2 className="text-xl font-bold text-ink mb-1">這一輪完成！</h2>
          <p className="text-ink-mute text-sm mb-6">下次複習排程已依答題結果自動更新</p>

          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-raised rounded-xl p-3">
              <p className="text-2xl font-bold text-ink">{total}</p>
              <p className="text-xs text-ink-mute mt-1">總題數</p>
            </div>
            <div className="bg-ok/10 rounded-xl p-3">
              <p className="text-2xl font-bold text-ok">{correct}</p>
              <p className="text-xs text-ink-mute mt-1">答對</p>
            </div>
            <div className="bg-bad/10 rounded-xl p-3">
              <p className="text-2xl font-bold text-bad">{wrong}</p>
              <p className="text-xs text-ink-mute mt-1">答錯</p>
            </div>
          </div>

          {evolved.length > 0 && (
            <div className="bg-gold/10 border border-gold/30 rounded-xl p-3 mb-6 text-sm text-gold space-y-1">
              {evolved.map((text, i) => <p key={i}>{text}</p>)}
            </div>
          )}

          <p className="text-3xl font-bold text-primary-light mb-1">{accuracy}%</p>
          <p className="text-sm text-ink-mute mb-6">正確率</p>

          <TodaySummary />

          <button
            onClick={handleKeepGoing}
            className="w-full bg-primary hover:bg-primary-hover text-white text-sm font-medium py-2 rounded-lg transition mb-2"
          >
            繼續背單字
          </button>
          <button
            onClick={() => navigate(`/books/${id}/collection`)}
            className="w-full bg-raised hover:bg-line text-ink text-sm font-medium py-2 rounded-lg transition mb-2"
          >
            看圖鑑
          </button>
          <button
            onClick={() => navigate('/books')}
            className="w-full bg-raised hover:bg-line text-ink text-sm font-medium py-2 rounded-lg transition"
          >
            回單字本
          </button>
        </div>
      </div>
    )
  }

  if (!currentWord) return null

  return (
    <div className="min-h-screen bg-page">
      <header className="bg-card border-b px-6 py-4 flex justify-between items-center">
        <button onClick={() => navigate('/books')} className="text-ink-mute hover:text-ink text-sm">
          ← 離開
        </button>
        <div className="text-center">
          <p className="text-sm font-medium text-ink-soft">{book?.name}</p>
          <p className="text-xs text-primary-light">SRS 複習</p>
        </div>
        <p className="text-sm text-ink-mute">{index + 1} / {total}</p>
      </header>

      <div className="bg-raised h-1">
        <div
          className="bg-primary h-1 transition-all"
          style={{ width: `${((index + 1) / total) * 100}%` }}
        />
      </div>

      <main className="max-w-2xl mx-auto px-4 py-6 flex flex-col items-center">
        {/* 生物放在卡片外，避免被誤認為單字的插圖 */}
        <div className="w-full flex items-center gap-3 mb-4 h-12">
          <span className="text-4xl">{currentWord.creature.emoji}</span>
          <div className="min-w-0 text-sm">
            <p className="text-ink-mute">
              {currentWord.creature.stage === 0
                ? '會孵出什麼呢？'
                : `${STAGES[currentWord.creature.stage]}${currentWord.creature.hungry ? ' · 🍖 餓了' : ''}`}
            </p>
            <p className="text-gold truncate" aria-live="polite">{message}</p>
          </div>
        </div>
        <div className="bg-card rounded-2xl shadow-md w-full p-8 md:p-12 text-center mb-6 min-h-52 md:min-h-80 flex flex-col items-center justify-center">
          <p lang={langMap[currentWord.language]} className="text-3xl md:text-5xl font-bold text-ink mb-2">{currentWord.word}</p>
          {currentWord.reading && (
            <p className="text-lg text-ink-mute mb-2">{currentWord.reading}</p>
          )}
          <button
            onClick={() => speak(currentWord.word, book?.language ?? 'ENGLISH')}
            className="mt-1 text-ink-mute hover:text-ink transition text-xl"
            title="播放發音"
          >
            🔊
          </button>

          {phase === 'answer' && (
            <div className="mt-4 pt-4 border-t w-full">
              <p className="text-xl text-ink-soft font-medium">{currentWord.translation}</p>
              {currentWord.example && <Example text={currentWord.example} language={currentWord.language} />}
            </div>
          )}
        </div>

        {phase === 'question' ? (
          <button
            onClick={() => setPhase('answer')}
            className="w-full bg-primary hover:bg-primary-hover text-white font-medium py-3 rounded-xl text-sm transition"
          >
            顯示答案
          </button>
        ) : (
          <div className="flex gap-3 w-full">
            <button
              onClick={() => handleAnswer(false)}
              disabled={submitting}
              className="flex-1 bg-bad/10 hover:bg-bad/20 text-bad font-medium py-3 rounded-xl text-sm transition border border-bad/30"
            >
              ✗ 不會
            </button>
            <button
              onClick={() => handleAnswer(true)}
              disabled={submitting}
              className="flex-1 bg-ok/10 hover:bg-ok/20 text-ok font-medium py-3 rounded-xl text-sm transition border border-ok/30"
            >
              ✓ 會了
            </button>
          </div>
        )}
      </main>
    </div>
  )
}
