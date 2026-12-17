import { useState } from "react"
import { Link } from "react-router-dom"

export function Signuppage(){
    const [username,setusername]=useState("")
    const [password,setpassword]=useState("")
    
    
    const signup=async()=>{

        console.log()
        if(username==""){
            
            alert("email should not be empty")
            return
        }
        if(password.length<6){
            alert("password should be greater than 6")
            return
        }
        let user={
            username:username,
            password:password
        }
        try{
       const response=await fetch(
      "http://localhost:7865/user",
      {
        method:"POST",
        headers:{
          "content-type":"application/json",
        },
        body:JSON.stringify(user),
      }
    );
        if(response.ok){
            
      alert("signup completed")
        const data = await response.json();
      
    }
     else{ alert("error")}
    }
    catch{
       alert("error")
    }
    }
    return<div>
        <div>
            <h1>sign up</h1>
        </div>
     
           
            email or username:<input type="text" onChange={e=>setusername(e.target.value)}/><br/>
            password:<input type="text" onChange={e=>setpassword(e.target.value)}/><br/>
            <button onClick={signup}>submit</button>
            <button><Link to="/login">login</Link></button>
      
    </div>
}