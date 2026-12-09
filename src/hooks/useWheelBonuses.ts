import { useEffect, useState } from 'react'

export const WHEEL_DB_URL = 'https://sorokin1969s-hash.github.io/cyberxseason2/data/db.json'
export const RATING_URL = 'https://sorokin1969s-hash.github.io/cyberxseason2/#/rating'
const REFRESH_MS = 20000

interface DbSpin {
  prizeKind?: string
  points?: number
  money?: number
}

/** Живые счётчики из колеса фортуны: бонусы, энергетики, деньги на баланс. Обновляется каждые 20 секунд */
export function useWheelBonuses() {
  const [total, setTotal] = useState<number | null>(null)
  const [energy, setEnergy] = useState<number | null>(null)
  const [money, setMoney] = useState<number | null>(null)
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
        const energyCount = list.filter((s) => s.prizeKind === 'item').length
        const moneySum = list.reduce(
          (acc, s) => acc + (s.prizeKind === 'money' ? Number(s.money) || 0 : 0),
          0,
        )
        if (alive) {
          setTotal(sum)
          setEnergy(energyCount)
          setMoney(moneySum)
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

  return { total, energy, money, spins, loaded }
}

export const fmt = (n: number) => n.toLocaleString('ru-RU')
