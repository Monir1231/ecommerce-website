import React from 'react'
import FirstNavbar from './AllNavbar/FirstNavbar'
import SecendNavbar from './AllNavbar/SecendNavbar'
import ThirdNavbar from './AllNavbar/ThirdNavbar'



const Navbar = () => {
  return (
    <>
       <div className=' max-w-7xl mx-auto md:py-4 py-2 md:px-6 px-3 font-inter'>
    <FirstNavbar/>
   <div className=' py-7'>
    <SecendNavbar/>
   </div>
  
    </div>
      <ThirdNavbar/>
    </>
   
  )
}

export default Navbar