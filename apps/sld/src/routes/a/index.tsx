import { paths } from "@/router"

export default function index() {
  return (
    <div class="text-center p-3 border border-dashed grid">
      <span>a_index</span>
      <a
        class="text-blue-300"
        href={paths.a.bb()}
      >
        to bb
      </a>
    </div>
  )
}
