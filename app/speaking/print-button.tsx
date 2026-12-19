"use client"

import { Printer } from "lucide-react"

export default function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="btn btn-secondary print:hidden">
      <Printer className="h-4 w-4" strokeWidth={1.5} aria-hidden />
      Print or save as PDF
    </button>
  )
}
