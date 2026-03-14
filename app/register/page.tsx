"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function Register(){

  const [username,setUsername] = useState("")
  const [password,setPassword] = useState("")
  const router = useRouter()

  const register = () => {

    const users = JSON.parse(localStorage.getItem("users") || "[]")

    if(users.find((u:any)=>u.username===username)){
      alert("User already exists")
      return
    }

    users.push({
      username,
      password,
      studies:[]
    })

    localStorage.setItem("users",JSON.stringify(users))

    router.push("/login")
  }

  return(

    <div className="flex items-center justify-center min-h-screen">

<div className="bg-white dark:bg-gray-900 p-8 w-96 rounded-xl shadow-lg">

<h1 className="text-2xl font-bold mb-6 text-center text-black dark:text-white">
Register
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
onClick={register}
className="w-full bg-green-600 text-white py-3 rounded hover:bg-green-500"
>
Register
</button>

<p className="text-center mt-4">
<a href="/login" className="text-blue-500">
Back to Login
</a>
</p>

</div>

</div>

)
}