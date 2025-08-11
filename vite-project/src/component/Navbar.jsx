import React ,{ useState } from 'react'
import {FaBars} from 'react-icons/fa'

import Logo from '../assets/KamuiLogo.png';


function navbar() {

const [toggle, setToggle]= useState(false);

const updateToggle =()=>{
  setToggle(!toggle)
}




  return (

<nav className='bg-white shadow-md md:fixed top-0 left-0 w-full z-50 ' > 

  <div className='container   mx-auto max-w-[1320px] relative h-auto p-10  flex flex-col md:flex-row md:justify-between md:items-center md:h-[80px]'> 
    <div>

      <a href="">
        <img  className="object-cover w-25 h-20  "src={Logo} alt="" />
      </a> 
    </div>
        <ul className={`${!toggle ? 'hidden': 'flex'} flex flex-col md:flex  md:flex-row my-5 font-semibold`}  >
          <li  className='my-2  md:mx-4  hover:underline hover:text-pink-500 duration-500 ease-in-out'><a href="">หน้าหลัก</a></li>
          <li className='my-2  md:mx-4  hover:underline hover:text-pink-500 duration-500 ease-in-out'><a href="">บริการ</a></li>
          <li className='my-2  md:mx-4  hover:underline hover:text-pink-500 duration-500 ease-in-out'><a href="">ตัวเลือก</a></li>
          <li className='my-2  md:mx-4  hover:underline hover:text-pink-500 duration-500 ease-in-out'><a href="">สินค้า</a></li>
          <li className='my-2  md:mx-4  hover:underline hover:text-pink-500 duration-500 ease-in-out'><a href="">ข่าวสาร</a></li>
          <li className='my-2  md:mx-4  hover:underline hover:text-pink-500 duration-500 ease-in-out'><a href="">ติดต่อสอบถาม</a></li>
        </ul>


        <ul className={`${!toggle ? 'hidden': 'flex'} flex flex-col  md:flex md:flex-row my-5`} >
          <li className='my-2 md:mx-4'><a className='inline-flex justify-center items-center py-2 px-4 text-[#4CAF4F] ' href="">Login</a></li>
          <li className='my-2 md:mx-4'><a className='inline-flex justify-center items-center py-2 px-4 bg-[#4CAF4F] text-white rounded-md' href="">Sign up</a></li>
        </ul>

        {/* icon */}

        <FaBars onClick={updateToggle} className='absolute right-5 cursor-pointer text-xl md:hidden'/>
  </div>
</nav>




    
  )
}

export default navbar