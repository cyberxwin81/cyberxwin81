import { Snowflake, Flag, MapPin, Coins } from 'lucide-react'
import { fmt, useWheelBonuses } from '@/hooks/useWheelBonuses'

const FUND_BASE = 40000 + 7150 // призовые + колесо фортуны 1 сезона (Киберлистопад)

const stats = [
  { icon: Snowflake, value: 'Сезон 2', label: 'Киберзима идёт сейчас' },
  { icon: Flag, value: '28.02.2027', label: 'финал действующего сезона' },
  { icon: MapPin, value: 'Красный проспект 81', label: 'адрес клуба' },
]

export default function Hero() {
  const { total } = useWheelBonuses()
  const fund = FUND_BASE + (total ?? 0)

  return (
    <section id="top" className="scanlines relative overflow-hidden border-b border-border/70">
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-6 sm:pb-24 sm:pt-24">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-8">
          <div>
            <p className="clip-tag hidden bg-primary/15 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.25em] text-primary sm:inline-block">
              CyberX Community · Сезонная активность
            </p>
            <h1 className="font-display mt-6 text-4xl leading-[1.05] tracking-wide sm:text-5xl xl:text-6xl">
              КОНКУРСЫ
              <br />
              КЛУБА <span className="text-glow text-primary">CYBERX</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Сезонные конкурсы компьютерного клуба CyberX: крути колесо фортуны,
              выполняй задания, копи рейтинг и занимай призовые места.
              Действующий сезон — прямо сейчас, прошедшие — в архиве.
            </p>
            <div className="mt-8 flex items-center gap-2 sm:gap-4">
          <a
            href="#current"
            className="clip-corner-sm inline-flex min-h-10 items-center gap-2 whitespace-nowrap bg-primary px-3 text-[10px] font-extrabold uppercase tracking-wider text-primary-foreground transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.98] sm:min-h-11 sm:px-7 sm:text-sm sm:tracking-widest"
          >
            <Snowflake className="size-4" strokeWidth={2.6} />
            Действующий сезон
          </a>
          <a
            href="#past"
            className="clip-corner-sm inline-flex min-h-10 items-center gap-2 whitespace-nowrap border border-border px-3 text-[10px] font-bold uppercase tracking-wider text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:min-h-11 sm:px-7 sm:text-sm sm:tracking-widest"
          >
            Прошедший сезон
          </a>
            </div>
          </div>

          <div className="relative">
            <img
              src="assets/team.webp"
              alt="Команда CyberX Community"
              className="hero-photo relative z-10 mx-auto w-full max-w-xl lg:max-w-none lg:scale-[1.1]"
            />
            <p className="clip-tag absolute bottom-6 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap bg-primary px-6 py-2 text-xs font-extrabold uppercase tracking-[0.3em] text-primary-foreground shadow-[0_0_28px_hsl(var(--neon)/0.5)]">
              Команда CyberX
            </p>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden border border-border bg-border lg:grid-cols-4">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="bg-card px-5 py-5">
              <Icon className="size-5 text-primary" strokeWidth={2.2} />
              <dd className="font-display mt-3 text-2xl text-foreground sm:text-3xl">{value}</dd>
              <dt className="mt-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {label}
              </dt>
            </div>
          ))}
          {/* Общий призовой фонд всех сезонов — живые бонусы колеса подтягиваются сами */}
          <div className="bg-card px-5 py-5">
            <Coins className="size-5 text-primary" strokeWidth={2.2} />
            <dd className="font-display mt-3 text-2xl text-primary sm:text-3xl">
              {total !== null ? `${fmt(fund)} ₽` : '···'}
            </dd>
            <dt className="mt-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              общий призовой фонд всех сезонов
            </dt>
          </div>
        </dl>
      </div>
    </section>
  )
}
