import DesignSystem from "./DesignSystem"
import { useState } from "react"
import { LoadingScreen } from "@/components/LoadingScreen"
import { GreetingScene } from "@/features/greeting/GreetingScene"
import { GivingLetterScene } from "@/features/giving-letter/GivingLetterScene"
import { QuizScene } from "@/features/quiz/QuizScene"
import { UnlockLetterScene } from "@/features/unlock-letter/UnlockLetterScene"
import { ConfessionScene } from "@/features/confession/ConfessionScene"
import { FinalStory } from "@/features/final-story/FinalStory"
import { SceneViewport } from "@/components/SceneViewport"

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
  let scene
  if (stage === "loading") scene = <LoadingScreen assets={essentialOpeningAssets} onReady={() => setStage("greeting")} />
  else if (stage === "greeting") scene = <GreetingScene onContinue={() => setStage("flow-02")} />
  else if (stage === "flow-02") scene = <GivingLetterScene onContinue={() => setStage("flow-03")} />
  else if (stage === "flow-03") scene = <QuizScene onComplete={() => setStage("flow-05")} />
  else if (stage === "flow-05") scene = <UnlockLetterScene onContinue={() => setStage("flow-06")} />
  else if (stage === "flow-06") scene = <ConfessionScene onContinue={() => setStage("flow-07")} />
  else if (stage === "flow-07") scene = <FinalStory onReplay={() => setStage("greeting")} />
  else scene = <main className="app-shell" aria-label="Flow 07 placeholder" />
  return <SceneViewport label={stage === "loading" ? "Loading" : "A Little Love Story"}>{scene}</SceneViewport>
}
