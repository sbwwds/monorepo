import { Title } from "@solidjs/meta"
import { paths } from "~/router"

export default function index() {
  return (
    <main class="Home">
      <Title>Home - Solid App</Title>
      <div>index</div>
      <a href={paths.a()}>to a</a>
    </main>
  )
}
