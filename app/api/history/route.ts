import { NextResponse } from "next/server"
import { studyData } from "@/lib/streakLogic"

export async function GET() {
  const history = [...studyData.dates].sort(
    (a, b) => new Date(b).getTime() - new Date(a).getTime()
  )

  return NextResponse.json({
    history
  })
}