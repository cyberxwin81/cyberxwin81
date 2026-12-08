import { useEffect, useState } from 'react'

export const WHEEL_DB_URL = 'https://sorokin1969s-hash.github.io/cyberx-wheel/data/db.json'
export const RATING_URL = 'https://sorokin1969s-hash.github.io/cyberx-wheel/#/rating'
const REFRESH_MS = 20000

interface DbSpin {
  prizeKind?: string
  points?: number
}

/** Живая сумма бонусов из колеса фортуны: обновляется каждые 20 секунд, ошибки не роняют интерфейс */
export function useWheelBonuses() {
  const [total, setTotal] = useState<number | null>(null)
  const [spins, setSpins] = useState<number | null>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    let alive = true
    let timer: ReturnType<typeof setTimeout>

    const load = async () => {
      try {
        const res = await fetch(WHEEL_DB_URL, { cache: 'no-store' })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const db = (await res.json()) as { spins?: DbSpin[] }
        const list = Array.isArray(db?.spins) ? db.spins : []
        const sum = list.reduce((acc, s) => acc + (s.prizeKind === 'points' ? Number(s.points) || 0 : 0), 0)
        if (alive) {
          setTotal(sum)
          setSpins(list.length)
          setLoaded(true)
        }
      } catch {
        // молча пропускаем — останется последнее удачное значение
      } finally {
        if (alive) timer = setTimeout(load, REFRESH_MS)
      }
    }

    void load()
    return () => {
      alive = false
      clearTimeout(timer)
    }
  }, [])

  return { total, spins, loaded }
}

export const fmt = (n: number) => n.toLocaleString('ru-RU')
