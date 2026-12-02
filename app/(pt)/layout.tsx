import "../globals.css"
import { meta, personJsonLd } from "../meta"

export { viewport } from "../meta"
export const metadata = meta("pt")

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        {children}
      </body>
    </html>
  )
}
