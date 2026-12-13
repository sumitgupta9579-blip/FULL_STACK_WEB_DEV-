import React from 'react'
import {useState} from "react"

function form() {
    const[name , setname] = useState("");
    const[email , setemail] = useState("");
    const[password , setpassword] = useState("");

function signup(e){
    e.preventDeafult()
    console.log("Form Submitted");
    console.log({name , email , password});
}

  return (
    <div>
        <h1>From in React</h1>
        <form action="" onSubmit={signup}>
            <label htmlFor="name">Name : </label>
            <input type="text" name="name" id="name" onInput={(e) => setname(e.target.value)} />
            <br />
            <label htmlFor="name">Email : </label>
            <input type="text" name="email" id="email" onInput={(e) => setemail(e.target.value)} />
             <br />
            <label htmlFor="name">Password : </label>
            <input type="text" name="password" id="password" onInput={(e) => setPassword(e.target.value)} />
             <br />
             <button>Submit</button>
        </form>
    </div>

  )
}

export default form