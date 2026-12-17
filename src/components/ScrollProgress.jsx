import { useEffect, useRef } from 'react'

export default function ScrollProgress() {
  const bar = useRef(null)
  useEffect(() => {
    let frame
    function update() {
      frame = null
      const range = document.documentElement.scrollHeight - window.innerHeight
      const progress = range > 0 ? Math.max(0, Math.min(1, window.scrollY / range)) : 0
      bar.current.style.transform = 'scaleX(' + progress + ')'
    }
    function schedule() {
      frame ??= requestAnimationFrame(update)
    }
    const resize = new ResizeObserver(schedule)
    resize.observe(document.body)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    schedule()
    return () => {
      resize.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [])
  return <div ref={bar} className="scroll-progress" aria-hidden="true" />
}
