import { useEffect, useRef } from 'react'

export default function useReveal() {
  const main = useRef(null)
  useEffect(() => {
    if (
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return
    const sections = main.current.querySelectorAll('.section')
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) {
          target.classList.add('is-visible')
          observer.unobserve(target)
        }
      }
    })
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top >= window.innerHeight) {
        section.classList.add('reveal')
        observer.observe(section)
      }
    })
    return () => {
      observer.disconnect()
      sections.forEach((section) => section.classList.remove('reveal', 'is-visible'))
    }
  }, [])
  return main
}
