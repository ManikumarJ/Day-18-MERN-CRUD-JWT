import React from 'react'
import { useState } from 'react'
import axios from 'axios'

const App = () => {
    const [user, setUser] = useState({name: "",email: "",password: ""});
    const clickChange = (e) =>{
        setUser({...user, [e.target.name] : e.target.value })
    }

    const handleClick = async (e) =>{
        try {
            e.preventDefault()
            const addData = await axios.post("http://localhost:5000/api/users/createdata", user)
            console.log(addData);            
        } catch (error) {
            console.log(error);  
        }
    }
  return (
    <>
    <h1>CRUD OPERATION</h1>
    <form>
        <input type='text' name='name' placeholder='Enter your name' value={user.name} onChange={clickChange}/>
        <br/>  <br/>
        <input type='email' name='email' placeholder='Enter your Email' value={user.email} onChange={clickChange}/>
        <br/>  <br/>
        <input type='password' name='password' placeholder='Enter your password' value={user.password} onChange={clickChange}/>
        <br/>  <br/>
         <button >Update</button>
         <button onClick={handleClick}>Add</button>
    </form>


    </>
  )
}

export default App