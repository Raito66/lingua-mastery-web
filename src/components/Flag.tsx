/** 國旗圖片；Windows 不支援國旗 emoji，只會顯示成 JP、US 字母 */
export default function Flag({ language }: { language: 'JAPANESE' | 'ENGLISH' }) {
  const className = 'inline-block h-[0.9em] w-auto align-[-0.08em] rounded-[2px] ring-1 ring-black/10'
  if (language === 'JAPANESE') {
    return (
      <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
        <rect width="30" height="20" fill="#fff" />
        <circle cx="15" cy="10" r="6" fill="#bc002d" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 38 20" className={className} aria-hidden="true">
      <rect width="38" height="20" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={(i * 20) / 13} width="38" height={20 / 13} fill="#b22234" />
      ))}
      <rect width="15.2" height={(20 / 13) * 7} fill="#3c3b6e" />
      {[2, 5.4, 8.8].flatMap((y) =>
        [2, 4.8, 7.6, 10.4, 13.2].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="0.75" fill="#fff" />),
      )}
    </svg>
  )
}
