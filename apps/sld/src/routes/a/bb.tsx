import type { ParentProps } from "solid-js"
import { app_g } from "../../App"

export default function bb_layout(props: ParentProps) {
  return (
    <div class="text-center p-3 border">
      <span style={{ color: app_g.color }}>bb_layout</span>
      {props.children}
    </div>
  )
}
