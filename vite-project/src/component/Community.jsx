import React from 'react'
import icon01 from '../assets/IDPASS.png'
import icon02 from '../assets/UID.png'
import icon03 from '../assets/credit-card.png'

function Community() {
  return (
        

    <div className='container mx-auto max-w[1320px] text-center '>

        <h2 className='text-[2.25rem] font-semibold text-[#4D4D4D]'>บริการเติมเกม</h2>
        <p className='text-[#717171] mb-5'>สามารถเลือกช่องทางที่ท่านต้องการได้เลย</p>
       
        <div className='grid grid-cols-1  md:grid-cols-3 gap-[100px] m-10 md:m-0'>
            <div className='shadow-lg p-10 rounded-lg ' data-aos="fade-up">
                <img className='w-100 mx-auto' src={icon01} alt="" />
                <h3 className='text-[1.75rem] font-bold text-[#4D4D4D]'>เติมเกมผ่าน ID-PASS<br/>เติมเกมง่าย ได้เร็ว ไม่มีสะดุด</h3>
                {/* <p>สิทธิ์พิเศษต่างๆ</p> */}
            </div>
            <div className='shadow-lg p-10 rounded-lg '  data-aos="fade-up">
                <img className='w-100 mx-auto'  src={icon02} alt="" />
                <h3 className='text-[1.75rem] font-bold text-[#4D4D4D]' >เติมเกม UID <br/>เติมเกมง่าย ได้เร็ว ไม่มีสะดุด</h3>
                {/* <p>สิทธิ์พิเศษต่างๆ</p> */}
            </div>
            <div className='shadow-lg p-10 rounded-lg  '  data-aos="fade-up">
                <img className='w-50 mx-auto'  src={icon03} alt="" />
                <h3 className='text-[1.75rem] font-bold text-[#4D4D4D]'>บัตรเติมเกม <br/>รับสิทธิพิเศษสุดคุ้ม</h3>
                {/* <p>สิทธิ์พิเศษต่างๆ</p> */}
            </div>
        </div>
    </div>

   
  )
}

export default Community