import { NextResponse } from "next/server"
import { addStudyDate } from "@/lib/streakLogic"

export async function POST() {
  const result = addStudyDate()

  if (!result.success) {
    return NextResponse.json(
      { message: result.message },
      { status: 400 }
    )
  }

  return NextResponse.json({
    message: result.message
  })
}