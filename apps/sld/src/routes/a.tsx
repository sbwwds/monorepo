import type { ParentProps } from "solid-js"
import { app_g } from "../App"

export default function a_layout(props: ParentProps) {
  return (
    <main class="text-center p-3 border">
      <span style={{ color: app_g.color }}>a layout</span>
      {props.children}
    </main>
  )
}
