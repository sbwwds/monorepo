"use client"

import { create } from "zustand"
import { combine } from "zustand/middleware"

const store = create(
  combine({ data: [] }, set => ({
    geto: (data: []) => set({ data }),
  })),
)

export default function Home() {
  const geto = store(s => s.geto)

  const hand = async () => {
    const req = await fetch("http://localhost:3000/api/owners")
    console.log(await req.json())
  }

  return (
    <div>
      <button
        type="button"
        onClick={hand}
      >
        call
      </button>
    </div>
  )
}
