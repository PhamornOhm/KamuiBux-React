import React from 'react'
import img01 from '../assets/phonekamui.png'

function Pixelgrade() {
  return (
    <div className='py-10'>

        <div className='container mx-auto max-[1320px] p-10 grid grid-cols-1 md:grid-cols-2'>

            <div data-aos="fade-right">
                <img className='w-250 ' src={img01} alt="" />
            </div>
            <div data-aos="fade-left">
                <h3 className='mt-5 md:mt-0 text-[2.25rem] font-semibold text-[#4D4D4D]'>Kamuibux เว็บเติมเกมออนไลน์ครบวงจร  </h3>
                <p className='text-[#717171] my-5'>เติมเพชร เติมพอยท์ โปรสุดคุ้ม ทุกเกมฮิต Genshin Impact, VALORANT, Ragnarok X, MU Origin 3, Zepeto และอีกมากมายปลอดภัย เติมได้ทุกค่าย ไม่ว่าจะเป็น Freefire, ROV, Garena, และเกมโปรดของคุณเติมเกมราคาถูก พร้อมส่วนลดพิเศษตลอด 24 ชั่วโมงเติมง่าย จ่ายไว ต้องที่ Kamuibux เท่านั้น!</p>
                <a href="" className='inline-flex justify-center items-center py-3 px-8 bg-[#4CAF4F] text-white rounded-md mt-5'>เรียนรู้เพิ่มเติม</a>

            </div>
        </div>
    </div>
  )
}

export default Pixelgrade