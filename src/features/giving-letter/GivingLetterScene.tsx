import { useState } from "react"
import { Heart } from "lucide-react"
import { Typewriter } from "@/features/greeting/GreetingScene"
import { givingLetterContent } from "./content"

type GivingLetterSceneProps = { onContinue: () => void }

export function GivingLetterScene({ onContinue }: GivingLetterSceneProps) {
  const [typingDone, setTypingDone] = useState(false)
  return <main className="giving-scene" aria-label="Flow 02 Giving Love Letter">
    <div className="letter-decoration letter-heart-one">♥</div><div className="letter-decoration letter-heart-two">♡</div><div className="letter-decoration letter-sparkle-one"></div><div className="letter-decoration letter-sparkle-two">✦</div>
    <div className="giving-content">
      <div className="giving-kicker"><Heart size={13} fill="currentColor"/> a special letter <Heart size={13} fill="currentColor"/></div>
      <div className="letter-character-wrap"><div className="letter-glow"/><img className="giving-character" src="/character/flow-2-give-letter.webp" alt="Cowok chibi berkacamata menawarkan surat cinta berhias pita" /></div>
      <div className="giving-bubble"><span className="giving-tail"/><h1>{givingLetterContent.heading}</h1><p><Typewriter text={givingLetterContent.message} onComplete={() => setTypingDone(true)}/></p></div>
      <button className={`giving-action ${typingDone ? "ready" : ""}`} onClick={onContinue}>{givingLetterContent.action}<Heart size={17} fill="currentColor"/></button>
    </div>
  </main>
}
