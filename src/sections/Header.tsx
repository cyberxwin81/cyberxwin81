import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Garland from '@/components/Garland'

const navItems = [
  { label: 'Действующий сезон', href: '#current' },
  { label: 'Прошедший сезон', href: '#past' },
  { label: 'Контакты', href: '#contacts' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-border/70 bg-background">
      <div className="relative pt-8 sm:pt-12">
        <Garland />
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#top"
          className="flex shrink-0 items-center outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          onClick={(e) => {
            e.preventDefault()
            setOpen(false)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          aria-label="CyberX Community — на главную"
        >
          <img
            src="assets/logo-header.png"
            alt="CyberX Community"
            className="h-10 w-auto sm:h-12"
            width={526}
            height={127}
          />
          <span className="ml-3 inline-flex items-center bg-red-600 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.25em] text-white shadow-[0_0_16px_hsl(var(--neon)/0.5)] sm:px-3 sm:py-1.5 sm:text-xs">
            Красный
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Основная навигация">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="px-3 py-2 text-sm font-semibold uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <Button
          variant="outline"
          size="icon"
          className="clip-corner-sm lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </Button>
      </div>

      {open && (
        <nav
          className="border-t border-border/70 bg-background/95 backdrop-blur-md lg:hidden"
          aria-label="Мобильная навигация"
        >
          <div className="mx-auto flex max-w-6xl flex-col px-4 py-3 sm:px-6">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="px-2 py-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
      </div>
    </header>
  )
}
