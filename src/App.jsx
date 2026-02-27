import React from 'react'
import { Outlet } from 'react-router'
import Navbar from './components/Navbar'
import Footer from './Components/Footer'



const App = () => {
  return (
     <div>
       <Navbar/>
      <div >
        <Outlet/>
      </div>
      <Footer/>
    </div>
  )
}

export default App