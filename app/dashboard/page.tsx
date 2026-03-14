"use client"

import { useEffect, useState } from "react"

export default function Dashboard(){

const [username,setUsername] = useState("")
const [streak,setStreak] = useState(0)
const [total,setTotal] = useState(0)
const [lastDate,setLastDate] = useState("")

useEffect(()=>{

const user = localStorage.getItem("currentUser")

if(!user){
window.location.href="/login"
return
}

setUsername(user)

const users = JSON.parse(localStorage.getItem("users") || "[]")

const u = users.find((x:any)=>x.username===user)

if(!u) return

setTotal(u.studies.length)

let count = u.studies.length
setStreak(count)

setLastDate(u.studies[u.studies.length - 1] || "None")

},[])



const markStudy = () => {

const username = localStorage.getItem("currentUser")

const users = JSON.parse(localStorage.getItem("users") || "[]")

const user = users.find((u:any)=>u.username===username)

const today = new Date().toISOString().split("T")[0]


if(user.studies.includes(today)){
alert("Already studied today")
return
}

user.studies.push(today)

localStorage.setItem("users",JSON.stringify(users))

setTotal(user.studies.length)
setStreak(user.studies.length)
setLastDate(new Date(today).toDateString())

}

return(

<div className="max-w-5xl mx-auto py-16 px-6">

<h1 className="text-4xl font-bold text-whitemb-10">
Welcome {username}
</h1>

<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

<div className="bg-gray-900 text-white p-6 rounded-xl shadow">
<h2 className="text-gray-400">Current Streak</h2>
<p className="text-4xl font-bold mt-2">{streak}</p>
</div>

<div className="bg-gray-900 text-white p-6 rounded-xl shadow">
<h2 className="text-gray-400">Total Study Days</h2>
<p className="text-4xl font-bold mt-2">{total}</p>
</div>

<div className="bg-gray-900 text-white p-6 rounded-xl shadow">
<h2 className="text-gray-400">Last Studied</h2>
<p className="text-xl mt-2">{lastDate}</p>
</div>

</div>

<button
onClick={markStudy}
className="mt-6 bg-gradient-to-r from-purple-600 to-pink-500 hover:opacity-90 px-6 py-3 rounded-lg text-white font-medium"
>
I Studied Today
</button>

</div>



)

}