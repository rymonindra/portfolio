import { useEffect, useState } from 'react'

export default function useRotatingWord(words, intervalMs = 3200) {
  const [wordIndex, setWordIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length)
    }, intervalMs)
    return () => clearInterval(id)
  }, [words.length, intervalMs])

  return words[wordIndex]
}
