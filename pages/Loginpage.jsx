import { useState } from "react"
export function Loginpage(){
    const [username,setusername]=useState()
    const [password,setpassword]=useState()
    const login=async()=>{
        let user={
            username:username,
            password:password
        }
        
        try{
       const response=await fetch(
      "http://localhost:7865/login",
      {
        method:"POST",
        headers:{
          "content-type":"application/json",
        },
        body:JSON.stringify(user),
      }
    );
        if(response.ok){
            
      alert("login sucessful")
        const data = await response.json();
      localStorage.setItem("id",data._id)
      console.log(data)
    }
     else{ alert("error")}
    }
    catch{
       alert("error")
    }
}
    return<div>
        <main><h1>login</h1></main>
        <div>
            username:<input type="text" onChange={e=>setusername(e.target.value)}/><br/>
            password:<input type="text" onChange={e=>setpassword(e.target.value)}/><br/>
            <button onClick={login}>login</button>
        </div>
        
    </div>
}