import React from "react";
import Logo from "/src/assets/logo.png";
import Icon from '/src/assets/Icon.png'
import { Link } from "react-router";

const SecendNavbar = () => {
  return (
    <nav className=" flex items-center justify-between">
     <div className=" flex items-center space-x-9">
       <div>
        {/* logo  */}
        <img className=" md:w-fit w-30 " src={Logo} />
      </div>

      <div className=" lg:flex hidden items-center space-x-4 ">
        <div className=" ">
          <select className=" pr-1 text-black font-inter font-bold shadow-none inset-0 text-sm hover:outline-none hover:border-0 uppercase ">
            <option>Homes </option>
            <option>about </option>
            <option>about</option>
          </select>
        </div>

        <div className=" ">
          <select className=" pr-1 text-black font-inter font-bold shadow-none inset-0 text-sm hover:outline-none hover:border-0 uppercase ">
            <option>Pages </option>
            <option>about </option>
            <option>about</option>
          </select>
        </div>

        <div className=" ">
          <select className=" pr-1 text-black font-inter font-bold shadow-none inset-0 text-sm hover:outline-none hover:border-0 uppercase ">
            <option>Products </option>
            <option>about </option>
            <option>about</option>
          </select>
        </div>

        <div className=" ">
          <select className=" pr-1 text-black font-inter font-bold shadow-none inset-0 text-sm hover:outline-none hover:border-0 uppercase ">
            <option>Contact</option>
            <option>about </option>
            <option>about</option>
          </select>
        </div>
      </div>
     </div>

     <div className=" lg:flex items-center space-x-6 hidden">
       <div className=" flex items-center space-x-3">
        <div className=" size-10 rounded-full bg-Gray"/>
          <div className=" size-10 rounded-full bg-Gray flex items-center justify-center">
           <img src={Icon}/>
          </div>
        <div className=" size-10 rounded-full bg-Gray"/>
        <div className=" ml-1.5">
          <p className=" text-[11px] text-[#666666]">welcome</p>
          <Link className=" text-Dark text-sm font-bold  uppercase">log in / Register</Link>
        </div>
      </div>

      <div className=" lg:flex  items-center space-x-2">
        <div className=" size-10 rounded-full bg-Gray relative">
         <sub className=" absolute  -bottom-1.5 right-0 size-5 rounded-full bg-Green flex items-center justify-center"><p className=" text-[11px] text-white">0</p></sub>

          </div>

           <div className=" ml-1.5">
          <p className=" text-[11px] text-[#666666]">cart</p>
          <Link className=" text-Dark text-sm font-bold  uppercase">$1,689.00</Link>
        </div>

      </div>


     </div>


    </nav>
  );
};

export default SecendNavbar;
