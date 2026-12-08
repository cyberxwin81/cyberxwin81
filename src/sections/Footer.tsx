import { Phone, MapPin, Clock, ArrowUp } from 'lucide-react'

export default function Footer() {
  return (
    <footer id="contacts" className="scroll-mt-[130px]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <img
              src="assets/logo-header.png"
              alt="CyberX Community"
              className="h-10 w-auto"
              width={526}
              height={127}
            />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Конкурсы компьютерного клуба CyberX.
              Играй, побеждай, забирай призовые.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-[0.25em] text-primary">
              Контакты
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href="tel:88004441302"
                  className="flex items-center gap-2.5 font-semibold text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Phone className="size-4 shrink-0 text-primary" />
                  8 (800) 444-13-02
                </a>
              </li>
              <li>
                <a
                  href="tel:+79939551892"
                  className="flex items-center gap-2.5 font-semibold text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Phone className="size-4 shrink-0 text-primary" />
                  +7 993 955-18-92
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-muted-foreground">
                <MapPin className="size-4 shrink-0 text-primary" />
                Новосибирск, Красный проспект 81
              </li>
              <li className="flex items-center gap-2.5 text-muted-foreground">
                <Clock className="size-4 shrink-0 text-primary" />
                Круглосуточно, без выходных
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-[0.25em] text-primary">
              Как участвовать
            </h3>
            <ol className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>1. Приходи в клуб CyberX в период сезона.</li>
              <li>2. Крути колесо и выполняй задания активности.</li>
              <li>3. Копи рейтинг и занимай призовые места.</li>
            </ol>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="clip-corner-sm mt-6 inline-flex min-h-11 cursor-pointer items-center gap-2 border border-border px-5 text-xs font-bold uppercase tracking-widest text-muted-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ArrowUp className="size-4" />
              Наверх
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 CyberX. Сезонные активности проходят на территории клуба. · сборка 08.12 20:10</p>
          <p>Сезон 2: Киберзима · Финал — 28 февраля 2027</p>
        </div>
      </div>
    </footer>
  )
}
