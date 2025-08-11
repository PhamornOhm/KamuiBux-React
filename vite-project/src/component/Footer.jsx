import React from 'react'
import { FaRegPaperPlane , FaInstagram, FaDribbble , FaTwitter, FaYoutube} from 'react-icons/fa'
import logos from '../assets/KamuiLogo2.png'
function Footer() {
  return (
    <div className='bg-[#263238] py-20'>

        <div className='container mx-auto max-w-[1320px]'>

        <div className='grid grid-cols-1 m-10 md:m-0 md:grid-cols-2 '>
            <div>
            <img className='w-50 h-50' src={logos} alt="" />
            <p className='my-10 text-white' >Copyright by KamuiBux <br/>All rights reserved</p>
            <ul className='flex md:flex-row'>
                <li className='mr-[1rem]'><a className='text-white text-[1.5rem]' href=""><FaInstagram /></a></li>
                <li className='mr-[1rem]'><a className='text-white text-[1.5rem]' href=""><FaDribbble /></a></li>
                <li className='mr-[1rem]'><a className='text-white text-[1.5rem]' href=""><FaTwitter /></a></li>
                <li className='mr-[1rem]'><a className='text-white text-[1.5rem]' href=""><FaYoutube/></a></li>
            </ul>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-3'>
            <div>
                <h4 className='text-[1.25rem] text-white font-semibold'>Kamui BUX</h4>
                <ul className='flex flex-col mb-5 '>
                    <li  className='mt-2'><a className='text-white text-[0.875rem]' href="">เกี่ยวกับเรา</a></li>
                    <li className='mt-2'><a className='text-white text-[0.875rem]' href="">เติมเกม</a></li>
                    <li className='mt-2'><a className='text-white text-[0.875rem]' href="">บัตรเติมเกม</a></li>
                    <li className='mt-2'><a className='text-white text-[0.875rem]' href="">เติมเครดิต</a></li>
                    <li className='mt-2'><a className='text-white text-[0.875rem]' href="">เงื่อนไขการให้บริการ</a></li>
                    <li className='mt-2'><a className='text-white text-[0.875rem]' href="">นโยบายความเป็นส่วนตัว</a></li>
                </ul>
            </div>

             <div>
                <h4 className='text-[1.25rem] text-white font-semibold'>ติดต่อเรา</h4>
                <ul className='flex flex-col mb-5 '>
                    <li  className='mt-2' ><a className='text-white text-[0.875rem]' href="">@kamui.999</a></li>
                    <li  className='mt-2' ><a className='text-white text-[0.875rem]' href="">kamuibux@gmail.com</a></li>
                   
                </ul>
            </div>
            <div>
                <h4 className='text-[1.25rem] text-white font-semibold'>ฟอมติดต่อ</h4>
                <form action="" className='flex mt-5'>
                    <div className='relative '>
                        <input className='bg-white/20 text-white text-[0.875rem] px-4 py-2 rounded-md' type="text" placeholder='Your Email' />
                        <button type='submit' className='absolute top-[10px] right-[10px] cursor-pointer'><FaRegPaperPlane className='text-white'/></button>
                    </div>
                </form>
            </div>
        </div>
        </div>
    </div>
    </div>
  )
}

export default Footer