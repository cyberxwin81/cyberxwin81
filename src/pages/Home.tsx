import Header from '@/sections/Header'
import Hero from '@/sections/Hero'
import CurrentSeason from '@/sections/CurrentSeason'
import PastSeason from '@/sections/PastSeason'
import Footer from '@/sections/Footer'
import Snowfall from '@/components/Snowfall'

export default function Home() {
  return (
    <div className="relative min-h-dvh">
      <Snowfall />
      <Header />
      <div className="h-[97px] sm:h-[113px]" aria-hidden="true" />
      <main>
        <Hero />
        <CurrentSeason />
        <PastSeason />
      </main>
      <Footer />
    </div>
  )
}
