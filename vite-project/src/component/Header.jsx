import React from 'react'
import Cat from '../assets/kamuibux.png'


function Header() {
  return (
<div
  className="bg-cover bg-center h-auto md:h-[920px] flex items-center "
  style={{ backgroundImage: `url(${Cat}) ` }}
>
        <div className='container mx-auto max-w-[1320px] p-10 flex flex-col md:flex-row md:justify-between md:items-center md:p-0'>
            <div>
            <h1 className='text-[6rem] leading-[1] font-semibold text-[#ffffff]'>ร้านเติมเกม <br/><span className='text-[#fd1c0c]'>คามุยบัค</span></h1>
            <p className='text-[#ffffff] mt-5 text-[20px]'>บริการเติมเกม 26 ชั่วโมง</p>
            <a href="" className='inline-flex justify-center items-center py-3 px-8 bg-[#4CAF4F] text-white rounded-md mt-5'>เลือกซื้อเลย</a>
        </div>

    
        
    </div>
    </div>
  )
}

export default Header