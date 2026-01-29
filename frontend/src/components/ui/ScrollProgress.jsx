import { useState, useEffect } from 'react'

function getScrollProgress() {
  const doc = document.documentElement
  const root = document.getElementById('root')
  const docMax = doc.scrollHeight - doc.clientHeight
  const rootMax = root ? root.scrollHeight - root.clientHeight : 0
  if (docMax > 0) return Math.min(1, doc.scrollTop / docMax)
  if (rootMax > 0 && root) return Math.min(1, root.scrollTop / rootMax)
  return 0
}

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => setProgress(getScrollProgress())
    update()
    const root = document.getElementById('root')
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    root?.addEventListener('scroll', update, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      root?.removeEventListener('scroll', update)
    }
  }, [])

  return (
    <div
      className="fixed inset-x-0 top-0 z-50 w-full overflow-hidden pt-[env(safe-area-inset-top,0px)]"
      aria-hidden
    >
      <div
        className="h-[3px] w-full origin-left bg-mutedGold transition-[transform] duration-150 ease-out sm:h-1 md:h-1.5"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden
      />
    </div>
  )
}
