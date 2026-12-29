"use client"

import type React from "react"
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
      className="grid gap-4 w-96 m-4"
      onSubmit={hand}
    >
      <label htmlFor="">
        <input
          className="w-full h-9 border rounded-md"
          type="text"
          name="url"
        />
      </label>
      <button
        className="bg-blue-500 text-white rounded-full w-16 h-9"
        type="submit"
      >
        call
      </button>
      {JSON.stringify(dt)}
    </form>
  )
}
