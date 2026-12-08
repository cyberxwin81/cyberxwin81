import { useEffect, useState } from 'react'
import { MapPin, Gift, CheckCircle2, ArrowUpRight, Trophy, ImageOff, Coins, Play, X } from 'lucide-react'
import { pastSeason } from '@/data/seasons'

const icons = { map: MapPin, gift: Gift, check: CheckCircle2, star: ArrowUpRight } as const

export default function PastSeason() {
  const [videoOpen, setVideoOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = videoOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [videoOpen])

  return (
    <section id="past" className="scroll-mt-[130px] border-b border-border/70">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="clip-corner border border-border bg-card p-6 sm:p-8">
            <p className="clip-tag inline-block bg-primary/15 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.25em] text-primary">
              Прошедший сезон · Сезон {pastSeason.number} · {pastSeason.period}
            </p>
            <h2 className="font-display mt-4 text-3xl tracking-wide sm:text-4xl">
              {pastSeason.name.toUpperCase()}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {pastSeason.description}
            </p>
            <ul className="mt-6 space-y-3">
              {pastSeason.facts.map((f) => {
                const Icon = icons[f.icon]
                return (
                  <li key={f.text} className="flex items-start gap-3 text-sm">
                    <Icon className="mt-0.5 size-4 shrink-0 text-primary" />
                    <span>{f.text}</span>
                  </li>
                )
              })}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setVideoOpen(true)}
                className="clip-corner-sm inline-flex min-h-11 items-center gap-2 bg-primary px-6 text-sm font-bold uppercase tracking-widest text-primary-foreground transition-colors hover:bg-primary/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Play className="size-4" />
                Смотреть видео
              </button>
            </div>
          </div>
          <div className="clip-corner relative min-h-64 overflow-hidden border border-border">
            <img
              src={pastSeason.photo}
              alt={`CyberX ${pastSeason.name} — ${pastSeason.address}`}
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/95 to-transparent p-5 pt-16">
              <p className="font-display text-lg tracking-wide text-foreground">
                SEASON {pastSeason.number}: {pastSeason.name.toUpperCase()}
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-primary">
                <MapPin className="size-3.5" />
                {pastSeason.address}
              </p>
            </div>
          </div>
        </div>

        {/* Призы сезона */}
        {pastSeason.prizes && (
          <div className="mt-14">
            <h3 className="font-display flex items-center gap-2 text-2xl tracking-wide">
              <Gift className="size-5 text-primary" />
              ПРИЗЫ <span className="text-primary">СЕЗОНА</span>
            </h3>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {pastSeason.prizes
                .filter((p) => p.place !== '7–10 место')
                .map((p) => (
                  <div
                    key={p.place}
                    className="card-neon clip-corner group border border-border bg-card"
                  >
                    <div className="prize-bg relative aspect-[4/3] overflow-hidden">
                      <img
                        src={p.img}
                        alt={`${p.place} — ${p.title}`}
                        loading="lazy"
                        className="h-full w-full object-contain p-4 transition-transform duration-200 group-hover:scale-[1.04]"
                      />
                      <span className="clip-tag absolute left-3 top-3 bg-primary px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-primary-foreground">
                        {p.place}
                      </span>
                    </div>
                    <div className="p-4 text-center">
                      <p className="text-sm font-bold leading-snug">{p.title}</p>
                    </div>
                  </div>
                ))}
              {/* Приз 7–10 место + спонсор — одна карточка */}
              <div className="card-neon clip-corner group border border-border bg-card sm:col-span-2">
                <div className="prize-bg relative flex aspect-[8/3] overflow-hidden">
                  <div className="relative h-full flex-1">
                    <img
                      src="assets/prize-7-10.png"
                      alt="7–10 место — 12 банок энергетика VOLT"
                      loading="lazy"
                      className="h-full w-full object-contain p-4 transition-transform duration-200 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="relative h-full flex-1 border-l border-border/60">
                    <img
                      src="assets/sponsor-volt.webp"
                      alt="Спонсор призов — VOLT"
                      loading="lazy"
                      className="h-full w-full object-contain p-5 transition-transform duration-200 group-hover:scale-[1.04]"
                    />
                  </div>
                  <span className="clip-tag absolute left-3 top-3 bg-primary px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-primary-foreground">
                    7–10 место
                  </span>
                </div>
                <div className="p-4 text-center">
                  <p className="text-sm font-bold leading-snug">12 банок энергетика VOLT</p>
                  <p className="mt-1 text-xs text-muted-foreground">Энергетик VOLT — спонсор</p>
                </div>
              </div>
              {/* Итоги колеса фортуны */}
              <div className="card-neon clip-corner flex flex-col justify-center gap-3 border border-border bg-card p-6 sm:col-span-2">
                <p className="clip-tag inline-block w-fit bg-primary/15 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.25em] text-primary">
                  Колесо фортуны
                </p>
                <p className="font-display flex items-center gap-3 text-3xl tracking-wide sm:text-4xl">
                  <Coins className="size-8 shrink-0 text-primary" />
                  <span>
                    <span className="text-primary">7 150</span> БОНУСОВ
                  </span>
                </p>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  выиграно участниками в колесе фортуны за сезон
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Победители — фото появятся позже */}
        {pastSeason.winners && (
          <div className="mt-14">
            <h3 className="font-display flex items-center gap-2 text-2xl tracking-wide">
              <Trophy className="size-5 text-primary" />
              ПОБЕДИТЕЛИ <span className="text-primary">СЕЗОНА</span>
            </h3>
            <div className="mt-6 grid gap-5 sm:grid-cols-3">
              {pastSeason.winners.map((w) => (
                <div key={w.place} className="card-neon clip-corner group relative border border-border bg-card">
                  <div className="prize-bg relative aspect-[4/5] overflow-hidden">
                    {w.photo ? (
                      <img
                        src={w.photo}
                        alt={`${w.name} — ${w.place}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
                        <ImageOff className="size-10 text-muted-foreground/50" />
                        <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                          Фото победителя
                          <br />
                          появится здесь
                        </p>
                      </div>
                    )}
                    <span className="clip-tag absolute left-3 top-3 z-10 bg-primary px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-primary-foreground">
                      {w.place}
                    </span>
                    <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-background via-background/70 to-transparent p-4 pt-16">
                      <p className="font-display text-base tracking-wide">{w.name}</p>
                      {w.points && (
                        <p className="mt-0.5 text-xs font-extrabold uppercase tracking-widest text-primary">
                          {w.points}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Модалка с видео сезона */}
      {videoOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setVideoOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Видео сезона Киберлистопад"
        >
          <div
            className="clip-corner relative w-full max-w-4xl border border-border bg-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setVideoOpen(false)}
              aria-label="Закрыть видео"
              className="absolute -right-2 -top-2 z-10 flex size-10 items-center justify-center border border-border bg-primary text-primary-foreground transition-colors hover:bg-primary/85"
            >
              <X className="size-5" />
            </button>
            <video
              src="assets/season-video.mp4"
              controls
              autoPlay
              playsInline
              className="aspect-video w-full bg-black"
            />
            <p className="p-3 text-center text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Season 1: Киберлистопад — видео с награждения
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
