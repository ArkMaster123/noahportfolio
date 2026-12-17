"use client"
import { Linkedin, Globe, Mail, ArrowUpRight } from "lucide-react"

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink px-5 pt-20 text-paper sm:px-8 md:px-14">
      <div className="mx-auto max-w-[96rem]">
        <div className="mb-16 grid grid-cols-1 gap-12 md:grid-cols-3">
          <div>
            <h2 className="font-[family-name:var(--font-instrument)] text-5xl italic">Noah Santoni</h2>
            <p className="mt-4 text-sm leading-relaxed text-paper/60">
              Head of Growth @ GroundCtrl
              <br />
              Founder @ Born & Brand
              <br />
              AI Innovation & Business Growth
            </p>
          </div>
          <div>
            <h4 className="mono mb-4 text-paper/50">Quick Links</h4>
            <ul className="space-y-2">
              {["Speaking", "About", "Experience", "Achievements", "Services"].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-sm font-medium transition-colors hover:text-flame">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mono mb-4 text-paper/50">Connect</h4>
            <div className="space-y-3 text-sm">
              <a href="https://www.linkedin.com/in/noahsantoni/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition-colors hover:text-flame">
                <Linkedin className="h-4 w-4" />
                LinkedIn
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a href="https://bornandbrand.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 transition-colors hover:text-flame">
                <Globe className="h-4 w-4" />
                Born & Brand
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <a href="mailto:noah@bornandbrand.com" className="flex items-center gap-2 transition-colors hover:text-flame">
                <Mail className="h-4 w-4" />
                noah@bornandbrand.com
              </a>
            </div>
          </div>
        </div>
        <div className="mono flex flex-col items-center justify-between gap-4 border-t border-paper/15 py-8 text-paper/40 md:flex-row">
          <p>© 2025 Noah Santoni. All rights reserved.</p>
          <p>Built with passion in London</p>
        </div>
      </div>
      <div aria-hidden className="pointer-events-none -mb-[3.2vw] select-none whitespace-nowrap text-center font-[family-name:var(--font-instrument)] text-[19vw] italic leading-[0.8] text-flame">
        Noah Santoni
      </div>
    </footer>
  )
}
