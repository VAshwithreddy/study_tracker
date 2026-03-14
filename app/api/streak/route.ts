import { NextResponse } from "next/server"
import { calculateStats } from "@/lib/streakLogic"

export async function GET() {
  const stats = calculateStats()

  return NextResponse.json({
    currentStreak: stats.currentStreak,
    totalDays: stats.totalDays,
    lastStudyDate: stats.lastStudyDate
  })
}