import React from 'react'
import Userslist from './components/Userslist'
import Usersform from './components/Usersform'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'

export default function () {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>

          <Route path="/" element={<Userslist />} />
          <Route path="/form" element={<Usersform />} />
           <Route path="/form/:id" element={<Usersform />} />

        </Routes>


      </BrowserRouter>


    </div>
  )
}
