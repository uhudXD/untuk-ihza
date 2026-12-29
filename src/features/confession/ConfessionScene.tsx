import { useState } from "react"
import { ChevronLeft, ChevronRight, Heart, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Typewriter } from "@/features/greeting/GreetingScene"
import { letterPages } from "./content"

type Props = { onContinue: () => void }

export function ConfessionScene({ onContinue }: Props) {
  const [mode, setMode] = useState<"confession" | "reading">("confession")
  const [page, setPage] = useState(0)
  const current = letterPages[page]

  if (mode === "confession") return <main className="confession-scene"><div className="confetti-petal cp-one">♡</div><div className="confetti-petal cp-two">✦</div><div className="confession-content"><div className="confession-character"><img src="/character/flow-shy.webp" alt="Karakter chibi tersipu menyampaikan perasaan" /></div><div className="confession-bubble"><span className="confession-kicker">a little confession</span><h1>Ada sesuatu yang ingin aku sampaikan...</h1><p><Typewriter text="Mungkin selama ini aku nggak selalu bisa mengungkapkan semuanya secara langsung. Jadi, aku tulis semuanya di surat ini, khusus untuk kamu." onComplete={() => undefined} /></p></div><Button className="confession-button" onClick={() => setMode("reading")}>Aku mau baca ♡ <Heart size={17} fill="currentColor" /></Button></div></main>

  const previous = () => setPage((value) => Math.max(0, value - 1))
  const next = () => setPage((value) => Math.min(letterPages.length - 1, value + 1))
  const lastPage = page === letterPages.length - 1

  return <main className="letter-reading-scene">
    <div className="letter-reading-content">
      <section className="letter-paper-stage" style={{ width: "min(94vw, 410px)", height: "min(62dvh, 500px)" }} aria-label={`Surat halaman ${page + 1} dari ${letterPages.length}`}>
        <img src="/character/letter-only.webp" alt="Kertas surat cinta dekoratif" />
        <article className="letter-reading-copy" style={{ left: "18%", width: "64%", transform: "none" }} key={page}>
          <h2>{current.title}</h2>
          {current.paragraphs.map((paragraph, index) => <p key={`${page}-${index}`} className={paragraph === "Aku ♡" ? "signature" : ""}>{paragraph}</p>)}
        </article>
      </section>
      <div className="letter-reading-footer">
        <div className="letter-page-dots" aria-label={`Halaman ${page + 1} dari ${letterPages.length}`}>{letterPages.map((_, index) => <Heart key={index} size={14} fill={index === page ? "currentColor" : "none"} />)}</div>
        <div className="letter-nav-row">
          <button className="letter-nav-arrow" onClick={previous} disabled={page === 0} aria-label="Halaman sebelumnya"><ChevronLeft size={18} /></button>
          {lastPage ? <Button className="confession-button next" onClick={onContinue}>Apa lagi nih? ♡ <Heart size={16} fill="currentColor" /></Button> : <Button className="confession-button next" onClick={next}>Lanjut <ChevronRight size={16} /></Button>}
          <button className="letter-nav-arrow" onClick={next} disabled={lastPage} aria-label="Halaman berikutnya"><ChevronRight size={18} /></button>
        </div>
        {lastPage && <p className="letter-reading-note"><Sparkles size={14} /> Eh, jangan pergi dulu yaa... masih ada sesuatu buat kamu.</p>}
      </div>
    </div>
  </main>
}
