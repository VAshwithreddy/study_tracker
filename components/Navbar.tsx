"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

export default function Navbar() {

  const [username, setUsername] = useState("")

  useEffect(() => {
    const user = localStorage.getItem("currentUser")
    if (user) setUsername(user)
  }, [])

  const logout = () => {
    localStorage.removeItem("currentUser")
    window.location.href = "/login"
  }

  return (

    <nav className="flex justify-between items-center px-10 py-5 border-b border-gray-800">

      <h1 className="text-xl font-bold text-blue-500">
        StudyStreak
      </h1>

      <div className="flex gap-6 items-center">

        <Link href="/dashboard">Dashboard</Link>

        <Link href="/history">History</Link>

        {username && (
          <span className="text-gray-400">
            {username}
          </span>
        )}

        {username && (
          <button
            onClick={logout}
            className="bg-red-600 px-4 py-2 rounded"
          >
            Logout
          </button>
        )}

      </div>

    </nav>

  )
}