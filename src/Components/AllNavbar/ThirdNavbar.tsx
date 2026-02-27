import React from 'react'
import { Link } from 'react-router'
import Seach from '../../assets/Symbol.png'

const ThirdNavbar = () => {
  return (
    <div className=' w-full bg-Green py-3 rounded-md'>
        <div className=' max-w-7xl mx-auto  md:px-6 px-3 font-inter flex items-center justify-between'>
           <div>
             <div className=' py-3 px-5 bg-white rounded-full w-fit flex items-center  justify-between gap-3'>

               <div>
                 <select className=" pr-1.5  text-black font-inter font-bold shadow-none inset-0 text-sm hover:outline-none hover:border-none hover:shadow-none hover:border-0 capitalize ">
                    <option>All Categories</option>
                     <option>Laptop</option>
                </select>
               </div>

               <div>
                     <input type=' text' placeholder='Search anything...' className=' text-[12px] text-[#999999] border-none shadow-none hover:outline-none outline-none pl-6 pr-14'/>
               </div>

              <Link to={"/"}>
               <img src={Seach}/>
               </Link>



            </div>
           </div>

         <div>
            <p className=' text-[13px] font-medium text-white'>free shipping over $199</p>
          </div>

           <div>
            <p className=' text-[13px] font-medium text-white'>30 days money back</p>
          </div>

          <div>
            <p className=' text-[13px] font-medium text-white'>100% secure payment</p>
          </div>


        </div>

       
    </div>
  )
}

export default ThirdNavbar