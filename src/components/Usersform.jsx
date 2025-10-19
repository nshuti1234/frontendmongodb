import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

export default function Usersform() {
   const navigate= useNavigate()
   const {id}=useParams()
   const isedit=!!id//means it will work only when we have the ID


   const [formdata, setformdata] = useState({
    username:'',email:'',password:'',isMale:true,village:'',age:0
   })
   
   useEffect(()=>{
    if(isedit){
        axios.get(`https://backend-mongodb-0ys7.onrender.com/users/${id}`) // fetch one user
        .then(response=>setformdata(response.data.data))
        .catch(error=>console.log(error))
    }


   },[id])

   function handlechange(e){
    const{ name,value}=e.target
    setformdata({...formdata,[name]:value})
    

   }
   const handleGenderChange = (e) => {
    setformdata({
      ...formdata,
      isMale: e.target.value === "true", // convert string -> boolean
    });
  };
   function handlesubmitt(e){
    e.preventDefault()
    const url = isedit?`https://backend-mongodb-0ys7.onrender.com/users/${id}`:`https://backend-mongodb-0ys7.onrender.com/users`
    const method =isedit?'put':'post'
    axios[method](url,formdata)
    .then(()=>navigate('/'))
    .catch(error=>console.log(error))
   }

    return (
        <div>
            <h1>{isedit?'edit user':'create user'}</h1>
            <form onSubmit={handlesubmitt}>
                <label htmlFor="name">name</label>
                <input value={formdata.username} onChange={handlechange} type="text" name='username' placeholder='name' /><br />
                <label htmlFor="age">age</label>
                <input value={formdata.age} onChange={handlechange} type="number" name='age' placeholder='age' /><br />
                <label htmlFor="email">email</label>
                <input value={formdata.email} onChange={handlechange} type='email' name='email' placeholder='email' /><br />
                <label htmlFor="password">password</label>
                <input value={formdata.password} onChange={handlechange} type="password" name='password' placeholder='password' /><br />
                <p>gender</p>
                <label htmlFor="male">male</label>
                <input checked={formdata.isMale===true} onChange={handleGenderChange} type="radio" name='isMale'/><br />
                <label htmlFor="female">female</label>
                <input checked={formdata.isMale===false} onChange={handleGenderChange}type="radio" name='isMale' /><br />
                <label htmlFor="city">village</label>
                <select value={formdata.village}onChange={handlechange} name="village" id="village">
                    <option value=""></option>
                    <option value="kanombe">kanombe</option>
                    <option value="kicukiro">kicukiro</option>
                    <option value="remera">remera</option>
                    <option value="kirehe">kirehe</option>
                    <option value="kimisagara">kimisagara</option>
                </select><br />

                <button type='submit'>submit</button>
            </form>
        </div>
    )
}
