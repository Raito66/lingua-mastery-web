import type { Word } from '../api/words'
import type { ReviewResult } from '../api/review'

export const STAGES = ['蛋', '幼體', '成體', '傳說']

/** 餵食後顯示的訊息 */
export function feedMessage(word: Word, { before, after }: ReviewResult, correct: boolean): string {
  if (after.stage > before.stage) {
    return `${word.word} ${before.stage === 0 ? '孵化' : '進化'}了！ ${before.emoji} → ${after.emoji}`
  }
  if (after.stage < before.stage) return `${word.word} 退化了… ${before.emoji} → ${after.emoji}`
  return correct ? `${after.emoji} ${word.word} 吃飽了` : `${after.emoji} ${word.word} 沒吃到，明天再試`
}
