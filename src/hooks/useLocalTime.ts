import { useEffect, useState } from 'react'

const formatter = new Intl.DateTimeFormat('en-IN', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
})

export function useLocalTime() {
  const [time, setTime] = useState(() => formatter.format(new Date()))

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setTime(formatter.format(new Date()))
    }, 30_000)

    return () => window.clearInterval(intervalId)
  }, [])

  return time
}
