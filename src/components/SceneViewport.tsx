import type { ReactNode } from "react"

type Props = { children: ReactNode; label?: string }

export function SceneViewport({ children, label = "Love story scene" }: Props) {
  return <div className="scene-viewport" aria-label={label}>{children}</div>
}
