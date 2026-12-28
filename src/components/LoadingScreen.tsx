import { useEffect, useState } from "react"
import { Heart, Sparkles } from "lucide-react"

type AssetStatus = "loading" | "ready" | "failed"

type LoadingScreenProps = {
  assets: readonly string[]
  onReady: (result: { failed: string[] }) => void
}

function preloadAsset(source: string) {
  return new Promise<AssetStatus>((resolve) => {
    const image = new Image()
    image.onload = async () => {
      try {
        await image.decode()
        resolve("ready")
      } catch {
        resolve("failed")
      }
    }
    image.onerror = () => resolve("failed")
    image.src = source
  })
}

export function LoadingScreen({ assets, onReady }: LoadingScreenProps) {
  const [statuses, setStatuses] = useState<AssetStatus[]>(() => assets.map(() => "loading"))
  const completed = statuses.filter((status) => status !== "loading").length
  const percentage = assets.length === 0 ? 100 : Math.round((completed / assets.length) * 100)

  useEffect(() => {
    let active = true
    const loadResults = assets.map(async (asset, index) => {
      const status = await preloadAsset(asset)
      if (active) {
        setStatuses((current) => current.map((value, currentIndex) => currentIndex === index ? status : value))
      }
      return status
    })
    Promise.all(loadResults).then((results) => {
      const finish = () => {
        if (!active) return
        setStatuses(results)
        onReady({ failed: assets.filter((_, index) => results[index] === "failed") })
      }
      finish()
    })
    return () => { active = false }
  }, [assets, onReady])

  return <main className="loading-screen" aria-live="polite" aria-label="Memuat LoveUI">
    <div className="loading-sparkle sparkle-one"><Sparkles size={18} /></div>
    <div className="loading-sparkle sparkle-two">✦</div>
    <div className="loading-heart heart-one">♥</div>
    <div className="loading-heart heart-two">♡</div>
    <div className="loading-center">
      <div className="heart-loader" aria-hidden="true"><Heart size={54} fill="currentColor" strokeWidth={1.5} /><span>♥</span></div>
      <p className="loading-kicker">a little love story</p>
      <h1>sebentar ya<span>...</span></h1>
      <p className="loading-copy">Sedang menyiapkan sesuatu yang spesial untukmu... ♡</p>
      <div className="loading-progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percentage}>
        <div className="loading-progress-head"><span>menyiapkan kejutan</span><strong>{percentage}%</strong></div>
        <div className="loading-track"><div className="loading-fill" style={{ width: `${percentage}%` }} /><Heart className="loading-progress-heart" size={20} fill="currentColor" /></div>
      </div>
    </div>
  </main>
}
