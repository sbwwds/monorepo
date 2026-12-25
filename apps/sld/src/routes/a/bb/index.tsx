import { paths } from "~/router"

export default function bb_index() {
  return (
    <div class="text-center p-3 border border-dashed grid">
      <span>bb_index</span>
      <a
        class="text-blue-300"
        href={paths.a()}
      >
        to a
      </a>
    </div>
  )
}
