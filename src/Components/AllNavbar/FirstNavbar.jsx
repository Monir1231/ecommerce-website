import React from 'react'
import { LangDemo, SelectDemo } from './DollerItem'
import Lanimg from '/src/assets/Lan.png'




const FirstNavbar = () => {
  return (
    <nav className=' flex items-center justify-between'>
      <div className=' flex items-center space-x-2.5'>
        <p className='py-2 px-4 bg-Gray rounded-md text-[12px] w-fit'> Hotline 24/7</p>
        <p className='text-[12px] font-bold'>(025) 3886 25 16</p>
      </div>
      <div className=' md:flex hidden items-center gap-7  '>

        <ul className='flex gap-5'>
          <li className=' text-sm'>Sell on Swoo</li>
          <li className=' text-sm'>Order Tracki</li>
        </ul>
           
           <div className=' flex items-center gap-2.5'>
             <div className='  border-r'>   <SelectDemo/> </div>
                <div className=' flex items-center gap-2'>
                <img src={Lanimg}/>
                  <LangDemo/>
                </div>
           </div>

      </div>
    </nav>
  )
}

export default FirstNavbar