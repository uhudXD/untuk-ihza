import DesignSystem from "./DesignSystem"
import { useState } from "react"
import { LoadingScreen } from "@/components/LoadingScreen"
import { GreetingScene } from "@/features/greeting/GreetingScene"
import { GivingLetterScene } from "@/features/giving-letter/GivingLetterScene"
import { QuizScene } from "@/features/quiz/QuizScene"
import { UnlockLetterScene } from "@/features/unlock-letter/UnlockLetterScene"
import { ConfessionScene } from "@/features/confession/ConfessionScene"
import { FinalStory } from "@/features/final-story/FinalStory"

const essentialOpeningAssets = [
  "/character/background.webp",
  "/character/flow-1-greetings.webp",
] as const

export default function App() {
  if (window.location.pathname === "/design-system") return <DesignSystem />
  return <LoveApp />
}

function LoveApp() {
  const [stage, setStage] = useState<"loading" | "greeting" | "flow-02" | "flow-03" | "flow-05" | "flow-06" | "flow-07">("loading")
  if (stage === "loading") return <LoadingScreen assets={essentialOpeningAssets} onReady={() => setStage("greeting")} />
  if (stage === "greeting") return <GreetingScene onContinue={() => setStage("flow-02")} />
  if (stage === "flow-02") return <GivingLetterScene onContinue={() => setStage("flow-03")} />
  if (stage === "flow-03") return <QuizScene onComplete={() => setStage("flow-05")} />
  if (stage === "flow-05") return <UnlockLetterScene onContinue={() => setStage("flow-06")} />
  if (stage === "flow-06") return <ConfessionScene onContinue={() => setStage("flow-07")} />
  if (stage === "flow-07") return <FinalStory onReplay={() => setStage("greeting")} />
  return <main className="app-shell" aria-label="Flow 07 placeholder" />
}
