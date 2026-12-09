import { useEffect, useState } from 'react'
import { MapPin, Star, Check, Gift, ImageOff, Coins, ArrowUpRight, Zap } from 'lucide-react'
import { currentSeason } from '@/data/seasons'
import { RATING_URL, fmt, useWheelBonuses } from '@/hooks/useWheelBonuses'

const factIcons = { map: MapPin, gift: Gift, check: Check, star: Star } as const

function useCountdown(target: string) {
  const calc = () => {
    const diff = new Date(target).getTime() - Date.now()
    if (diff <= 0) return null
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff / 3600000) % 24),
      minutes: Math.floor((diff / 60000) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    }
  }
  const [left, setLeft] = useState(calc)
  useEffect(() => {
    const t = setInterval(() => setLeft(calc()), 1000)
    return () => clearInterval(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target])
  return left
}

const pad = (n: number) => String(n).padStart(2, '0')

// Заглушки призов — фото и названия добавятся позже, размеры как в прошедшем сезоне
const prizePlaceholders: {
  place: string
  name?: string
  sub?: string
  img?: string
  h?: string
  dark?: boolean
}[] = [
  { place: 'Чемпион · 1 место', name: 'Секретный приз', img: 'assets/prize-secret.webp' },
  {
    place: '2 место',
    name: 'Red Square Alumix 68 Yotei g3ms Magnetite Ice',
    img: 'assets/prize-keyboard.webp',
    h: 'h-[70%]',
  },
  {
    place: '3 место',
    name: 'Коврик SteelSeries QCK+',
    sub: 'как у Donk',
    img: 'assets/prize-pad.webp',
  },
  {
    place: '4–6 место',
    name: 'Сертификат на 2000 ₽',
    img: 'assets/prize-cert.webp',
    dark: true,
  },
]

export default function CurrentSeason() {
  const left = useCountdown(currentSeason.finalDate!)
  const { total, energy, money } = useWheelBonuses()

  return (
    <section id="current" className="scroll-mt-[130px] border-b border-border/70">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <div className="clip-corner border border-border bg-card p-6 sm:p-8">
            <p className="clip-tag inline-flex items-center gap-2 bg-primary px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.25em] text-primary-foreground">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-foreground opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-primary-foreground" />
              </span>
              Действующий · Сезон {currentSeason.number}
            </p>
            <h2 className="font-display mt-5 text-3xl tracking-wide sm:text-4xl">
              {currentSeason.name.toUpperCase()}
            </h2>
            <p className="mt-3 text-sm font-bold uppercase tracking-widest text-muted-foreground">
              {currentSeason.period}
            </p>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {currentSeason.description}
            </p>
            <ul className="mt-6 space-y-3">
              {currentSeason.facts.map((f) => {
                const Icon = factIcons[f.icon]
                return (
                  <li key={f.text} className="flex items-start gap-3 text-sm">
                    <Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{f.text}</span>
                  </li>
                )
              })}
            </ul>
            <p className="mt-8 border-l-2 border-primary pl-4 text-sm font-semibold text-muted-foreground">
              Принимай участие в клубе — Красный проспект 81.
            </p>
          </div>

          <div className="clip-corner border border-border bg-card p-6 sm:p-8 lg:mt-0">
            <p className="text-xs font-extrabold uppercase tracking-[0.25em] text-muted-foreground">
              До финала сезона
            </p>
            {left ? (
              <div className="mt-4 grid grid-cols-4 gap-2">
                {[
                  { v: pad(left.days), l: 'дней' },
                  { v: pad(left.hours), l: 'часов' },
                  { v: pad(left.minutes), l: 'минут' },
                  { v: pad(left.seconds), l: 'секунд' },
                ].map((c) => (
                  <div key={c.l} className="border border-border bg-secondary/60 px-1 py-4 text-center">
                    <p className="font-display text-2xl text-primary tabular-nums sm:text-4xl">
                      {c.v}
                    </p>
                    <p className="mt-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      {c.l}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="font-display mt-4 text-3xl text-primary">ФИНАЛ СЕЗОНА!</p>
            )}
            <p className="mt-5 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
              Финал сезона {currentSeason.name} — 28 февраля 2027. Успевай крутить колесо
              и подниматься в рейтинге до самого финального дня.
            </p>
          </div>
        </div>

        {/* Призы сезона — заглушки, фото и названия появятся позже */}
        <div className="mt-14">
          <h3 className="font-display flex items-center gap-2 text-2xl tracking-wide">
            <Gift className="size-5 text-primary" />
            ПРИЗЫ <span className="text-primary">СЕЗОНА</span>
          </h3>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {prizePlaceholders.map(({ place, name, sub, img, h, dark }) => (
              <div key={place} className="card-neon clip-corner border border-border bg-card">
                <div
                  className={`relative flex aspect-[4/3] items-center justify-center overflow-hidden ${img && !dark ? 'secret-prize' : 'prize-bg'}`}
                >
                  {img ? (
                    <img
                      src={img}
                      alt={name}
                      className={`${dark ? 'cert-img' : 'secret-prize-img'} ${h ?? 'h-[86%]'} w-auto object-contain`}
                    />
                  ) : (
                    <ImageOff className="size-10 text-muted-foreground/40" />
                  )}
                  <span className="clip-tag absolute left-3 top-3 bg-primary px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-primary-foreground">
                    {place}
                  </span>
                </div>
                <div className="p-4 text-center">
                  <p
                    className={`text-sm font-bold leading-snug ${name ? 'text-foreground' : 'text-muted-foreground'}`}
                  >
                    {name ?? 'Приз появится позже'}
                  </p>
                  {sub && (
                    <p className="mt-0.5 text-xs font-semibold uppercase tracking-widest text-primary">
                      {sub}
                    </p>
                  )}
                </div>
              </div>
            ))}
            {/* Приз спонсора — 7–10 место */}
            <div className="card-neon clip-corner border border-border bg-card sm:col-span-2">
              <div className="secret-prize relative flex aspect-[8/3] items-center justify-center overflow-hidden">
                <img
                  src="assets/prize-flash.webp"
                  alt="12 банок энергетика Flash"
                  className="secret-prize-img h-[88%] w-auto object-contain"
                />
                <span className="clip-tag absolute left-3 top-3 bg-primary px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-primary-foreground">
                  7–10 место
                </span>
              </div>
              <div className="p-4 text-center">
                <p className="text-sm font-bold leading-snug text-foreground">
                  12 банок энергетика Flash
                </p>
                <p className="mt-0.5 text-xs font-semibold uppercase tracking-widest text-primary">
                  Спонсор FLASH
                </p>
              </div>
            </div>
            {/* Живая плашка колеса фортуны */}
            <div className="card-neon clip-corner flex flex-col justify-center gap-3 border border-border bg-card p-6 sm:col-span-2">
              <p className="clip-tag inline-block w-fit bg-primary/15 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.25em] text-primary">
                Колесо фортуны
              </p>
              <p className="font-display flex items-center gap-3 text-3xl tracking-wide sm:text-4xl">
                <Coins className="size-8 shrink-0 text-primary" />
                <span>
                  <span className="text-primary">{total !== null ? fmt(total) : '···'}</span> БОНУСОВ
                </span>
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-1.5 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <Zap className="size-4 text-primary" strokeWidth={2.4} />
                  энергетиков выиграно:{' '}
                  <b className="text-foreground">{energy !== null ? energy : '···'}</b>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Coins className="size-4 text-primary" strokeWidth={2.4} />
                  на баланс выиграно:{' '}
                  <b className="text-foreground">{money !== null ? `${fmt(money)} ₽` : '···'}</b>
                </span>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                выиграно участниками в колесе фортуны · данные обновляются каждые 20 секунд
              </p>
              <a
                href={RATING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="clip-corner-sm mt-1 inline-flex w-fit min-h-10 items-center gap-2 border border-primary/60 px-5 text-xs font-bold uppercase tracking-widest text-primary transition-colors hover:bg-primary/10"
              >
                Рейтинг
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
