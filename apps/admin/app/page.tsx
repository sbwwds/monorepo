"use client"

import React from "react"
import { create } from "zustand"
import { combine } from "zustand/middleware"

const dt: {
  id: number
  name: string
  phone: string
}[] = []

const store = create(
  combine({ dt }, set => ({
    geto: (opt: typeof dt) => set({ dt: opt }),
  })),
)

export default function Home() {
  const dt = store(s => s.dt)
  const geto = store(s => s.geto)

  const hand = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    const req = await fetch(fd.get("url") as string)
    const res = await req.json()
    geto(res)
  }

  return (
    <form
      style={{
        display: "grid",
        gap: "16px",
        width: "500px",
        margin: "16px",
      }}
      onSubmit={hand}
    >
      <label htmlFor="">
        <input
          style={{
            width: "100%",
            border: "1px solid",
          }}
          type="text"
          name="url"
        />
      </label>
      <button type="submit">call</button>
      {JSON.stringify(dt)}
    </form>
  )
}
