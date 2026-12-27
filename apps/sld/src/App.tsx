import { Title } from "@solidjs/meta"
import { createStore, Loading } from "solid-js"
import "./App.css"
import { Router } from "./router"

export const [app_g, app_s] = createStore({ color: "" })

export default function App() {
  const hand = e => {
    app_s(d => {
      d.color = e.currentTarget.value
    })
  }
  return (
    <Router>
      {props => (
        <>
          <Title>App</Title>
          <div class="backdrop-blur-lg h-16 border m-4">
            <span style={{ color: app_g.color }}>app layout</span>
            <input
              type="color"
              onChange={hand}
            />

            <div>power by caddy</div>
          </div>
          <Loading fallback={<main class="px-4 py-12">Loading…</main>}>
            {props.children}
          </Loading>
        </>
      )}
    </Router>
  )
}
