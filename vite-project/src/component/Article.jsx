import React from 'react'
import article01 from '../assets/rov.jpg'
import article02 from '../assets/game.jpg'
import article03 from '../assets/phonegamer.jpg'
import { HiOutlineArrowNarrowRight } from "react-icons/hi";

function Article() {
  return (
    <div className='pt-10 pb-20 text-center'>
        <div className='container mx-auto max-w-[1320px] p-10 '>
            <h3 className='text-[2.2rem] font-semibold text-[#4D4D4D]'>ข่าวสาร & อัพเดตเกม</h3>
            <p className='text-[#717171] '>ติดตามทุกความเคลื่อนไหวในวงการเกม ไม่ว่าจะเป็นข่าวเปิดตัวเกมใหม่การอัปเดตแพตช์เวอร์ชันล่าสุด บทสัมภาษณ์ทีมพัฒนา <br/> รีวิวเนื้อหาใหม่รวมถึงกิจกรรมและโปรโมชั่นพิเศษ เพื่อให้คุณไม่พลาดทุกเหตุการณ์สำคัญและได้อัปเดตข้อมูลก่อนใคร</p>
        


        <div className='my-10'  data-aos="fade-up">
  <div className='grid grid-cols-1 md:grid-cols-3 gap-10'>
    <div className='m-5 md:m-0 flex flex-col items-center'>
      <img className='rounded-xl w-full h-auto object-cover md:h-82 md:w-88'  src={article01} alt="" />
      <div className='bg-[#F5F7FA] -mt-6 w-full max-w-[350px] p-5 shadow-lg rounded-xl'>
        <p className='font-bold text-[1.25rem] text-[#717171] mb-5'>ข่าวเกม Rov วันนี้</p>
        <a className='flex justify-center items-center text-[#4CAF4F] font-bold' href="">
          อ่านต่อ <HiOutlineArrowNarrowRight className='ml-2' />
        </a>
      </div>
    </div>

    <div className='m-5 md:m-0 flex flex-col items-center'>
      <img className='rounded-xl w-full h-auto object-cover md:h-82 md:w-88' src={article02} alt="" />
      <div className='bg-[#F5F7FA] -mt-6 w-full max-w-[350px] p-5 shadow-lg rounded-xl'>
        <p className='font-bold text-[1.25rem] text-[#717171] mb-5'>10 เกมมือถือออกใหม่ปี 2025</p>
        <a className='flex justify-center items-center text-[#4CAF4F] font-bold' href="">
          อ่านต่อ <HiOutlineArrowNarrowRight className='ml-2' />
        </a>
      </div>
    </div>

    <div className='m-5 md:m-0 flex flex-col items-center'>
      <img className='rounded-xl w-full h-auto object-cover md:h-75 md:w-85' src={article03} alt="" />
      <div className='bg-[#F5F7FA] -mt-6 w-full max-w-[350px] p-5 shadow-lg rounded-xl'>
        <p className='font-bold text-[1.25rem] text-[#717171] mb-5'>มือถือรุ่นไหนเหมาะสำหรับชาวเกมเมอร์</p>
        <a className='flex justify-center items-center text-[#4CAF4F] font-bold' href="">
          อ่านต่อ <HiOutlineArrowNarrowRight className='ml-2' />
        </a>
      </div>
    </div>
  </div>
</div>

        </div>

        

    </div>
  )
}

export default Article