"use client"

import { useEffect, useState } from "react"

export default function History(){

const [history,setHistory] = useState<string[]>([])

useEffect(()=>{

const user = localStorage.getItem("currentUser")

const users = JSON.parse(localStorage.getItem("users") || "[]")

const u = users.find((x:any)=>x.username===user)

if(u) setHistory(u.studies.reverse())

},[])

return(

<div className="max-w-3xl mx-auto py-20">

<h1 className="text-3xl mb-8 font-bold">
Study History
</h1>

{history.map((d,i)=>(
<p key={i}>{d}</p>
))}

</div>

)
}