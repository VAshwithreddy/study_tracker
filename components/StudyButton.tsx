"use client"

export default function StudyButton(){

const markStudy = () => {

const username = localStorage.getItem("currentUser")

const users = JSON.parse(localStorage.getItem("users") || "[]")

const user = users.find((u:any)=>u.username===username)

const today = new Date().toISOString().split("T")[0]

if(user.studies.includes(today)){
alert("Already marked today")
return
}

user.studies.push(today)

localStorage.setItem("users",JSON.stringify(users))

alert("Study recorded")

}

return(

<button
onClick={markStudy}
className="bg-purple-600 px-6 py-3 rounded"
>
I Studied Today
</button>

)
}