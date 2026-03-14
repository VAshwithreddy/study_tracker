"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function Login() {

  const [username,setUsername] = useState("")
  const [password,setPassword] = useState("")
  const router = useRouter()

  const login = () => {

    const users = JSON.parse(localStorage.getItem("users") || "[]")

    const user = users.find(
      (u:any)=>u.username === username && u.password === password
    )

    if(!user){
      alert("Invalid login")
      return
    }

    localStorage.setItem("currentUser", username)

    router.push("/dashboard")
  }

  return(

   <div className="flex items-center justify-center min-h-screen">

  <div className="bg-white dark:bg-gray-900 p-8 w-96 rounded-xl shadow-lg">

    <h1 className="text-2xl font-bold mb-6 text-center text-black dark:text-white">
      Login
    </h1>

   <input
placeholder="Username"
value={username}
onChange={(e)=>setUsername(e.target.value)}
className="w-full p-3 mb-4 border rounded bg-white text-black dark:bg-gray-800 dark:text-white"
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
className="w-full p-3 mb-4 border rounded bg-white text-black dark:bg-gray-800 dark:text-white"
/>

<button
onClick={login}
className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-500"
>
Login
</button>

<p className="text-center mt-4">
<a href="/register" className="text-blue-500">
Create Account
</a>
</p>

</div>

</div>

)
}