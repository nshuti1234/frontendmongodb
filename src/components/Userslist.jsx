import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Userslist() {
    const [user, setUser] = useState([])
    const [loading, setloading] = useState(true)

    useEffect(() => { //to fetch users
        axios.get('https://backend-mongodb-0ys7.onrender.com/users')
            .then(response => {
                setUser(response.data.data)
                setloading(false)
            })
            .catch(error => {
                console.log(error)
                setloading(false)
            })

    }, [])
    
     function deleteuser(id){
       if(window.confirm('are you sure you want to delete user')){
        axios.delete(`https://backend-mongodb-0ys7.onrender.com/users/${id}`)
         .then(() => {
                setUser(user.filter(u=>u._id !==id))
                setloading(false)
            })
            .catch(error => {
                console.log(error)
                setloading(false)
            })
       }
     }


    if (loading) {
        return <p>Loading...</p>
    }
    return (
        <div>
            <h1>Userslist</h1>
            <Link to={'/form'}>add new user</Link>

             {user.length===0?(
                <p>no users found</p>
             ):(
                <table border={1}>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>username</th>
                            <th>village</th>
                            <th>age</th>
                            <th>email</th>
                            <th>actions</th>
                        </tr>
                    </thead>
                     <tbody>
                        {user.map(u=>(
                            <tr key={u._id}>
                                <td>{u._id}</td>
                                <td>{u.username}</td>
                                <td>{u.village}</td>
                                <td>{u.age}</td>
                                <td>{u.email}</td>
                                <td>
                                    <Link to={`/form/${u._id}`}>edit</Link>
                                    <button onClick={()=>deleteuser(u._id)}>delete</button>
                                </td>
                            </tr>
                        ))}
                     </tbody>
                </table>
             )}
        </div>
    )
}
