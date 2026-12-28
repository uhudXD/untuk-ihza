import { useEffect, useRef, useState } from "react"
import { Heart, Sparkles } from "lucide-react"
import { greetingContent } from "./content"

type GreetingSceneProps = { onContinue: () => void }

export function Typewriter({ text, onComplete }: { text: string; onComplete: () => void }) {
  const [visibleText, setVisibleText] = useState("")
  const onCompleteRef = useRef(onComplete)

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  useEffect(() => {
    let index = 0
    const timer = window.setInterval(() => {
      index += 1
      setVisibleText(text.slice(0, index))
      if (index >= text.length) {
        window.clearInterval(timer)
        onCompleteRef.current()
      }
    }, 42)
    return () => window.clearInterval(timer)
  }, [text])
  return <span>{visibleText}<span className="typewriter-caret" aria-hidden="true">|</span></span>
}

export function GreetingScene({ onContinue }: GreetingSceneProps) {
  const [typingDone, setTypingDone] = useState(false)
  return <main className="greeting-scene" aria-label="Flow 01 Greetings">
    <div className="scene-petal petal-one">✦</div><div className="scene-petal petal-two">♥</div><div className="scene-petal petal-three">♡</div>
    <div className="scene-sparkle sparkle-left"><Sparkles size={18}/></div><div className="scene-sparkle sparkle-right">✧</div>
    <div className="greeting-content">
      <div className="greeting-kicker"><Heart size={13} fill="currentColor"/> a little surprise <Heart size={13} fill="currentColor"/></div>
      <div className="character-wrap"><div className="character-glow"/><img className="greeting-character" src="/character/flow-1-greetings.webp" alt="Cowok chibi berkacamata melambaikan tangan dengan hoodie pink" /></div>
      <div className="greeting-bubble"><span className="bubble-tail"/><h1>{greetingContent.heading}</h1><p><Typewriter text={greetingContent.message} onComplete={() => setTypingDone(true)}/></p></div>
      <button className={`greeting-action ${typingDone ? "ready" : ""}`} onClick={onContinue} aria-label={greetingContent.action}>{greetingContent.action}<Heart size={17} fill="currentColor"/></button>
    </div>
  </main>
}
