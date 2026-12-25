import { langMap } from '../utils/tts'

/** 例句；第一行是原文，換行後是中文翻譯（自己新增的例句可能沒有翻譯） */
export default function Example({ text, language }: { text: string; language: string }) {
  const [sentence, ...translation] = text.split('\n')
  return (
    <div className="text-sm mt-2">
      <p lang={langMap[language]} className="text-ink-soft">{sentence}</p>
      {translation.length > 0 && <p className="text-ink-mute mt-0.5">{translation.join(' ')}</p>}
    </div>
  )
}
