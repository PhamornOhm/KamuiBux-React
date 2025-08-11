import React from 'react'
import img02 from '../assets/Question.png'
function How() {
  return (
   <div className='py-10'>
   
           <div className='container mx-auto max-[1320px] p-10 grid grid-cols-1 md:grid-cols-2'>
   
              
               <div data-aos="fade-right">
                   <h3 className='mt-5 md:mt-0 text-[2.25rem] font-semibold text-[#4D4D4D]'>ทำไมต้องเลือกเติมกับ <br/>KamuiBux</h3>
                   <p className='text-[#717171] my-5'>เพราะคุณจะได้รับประสบการณ์ใหม่ๆกับการเติมเกมที่กวนๆ ฮาๆไปพร้อมกับแอดมินสุดปั่น จนลูกค้าต้องหนีไปร้านอื่น หย๊อกหยอก</p>
                   <a href="" className='inline-flex justify-center items-center py-3 px-8 bg-[#4CAF4F] text-white rounded-md mt-5'>เรียนรู้เพิ่มเติม</a>
   
               </div >
                <div className='mt-10   md:mt-0 'data-aos="fade-left">
                   <img className=' w-full max-w-[750px] mx-auto mt-10  ' src={img02} alt="" />
               </div>
           </div>
           
       </div>
  )
}

export default How