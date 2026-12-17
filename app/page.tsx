import Header from "@/components/supper/header"
import Hero from "@/components/supper/hero"
import Menu from "@/components/supper/menu"
import Host from "@/components/supper/host"
import Seating from "@/components/supper/seating"
import Career from "@/components/supper/career"
import Specials from "@/components/supper/specials"
import Carte from "@/components/supper/carte"
import Spots from "@/components/supper/spots"
import Reserve from "@/components/supper/reserve"

export default function Home() {
  return (
    <div className="sc bg-cloth text-char">
      <a href="#menu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-cloth focus:p-3">
        Skip to the menu
      </a>
      <Header />
      <main>
        <Hero />
        <Menu />
        <Host />
        <Seating />
        <Career />
        <Specials />
        <Carte />
        <Spots />
      </main>
      <Reserve />
    </div>
  )
}
