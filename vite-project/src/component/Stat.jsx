import React from 'react'
import stat1 from '../assets/users-alt.png'
import stat2 from '../assets/console-controller.png'
import stat3 from '../assets/calendar-clock.png'
import stat4 from '../assets/feedback-alt.png'

function Stat() {
  return (
    <div className='bg-[#F5F7FA] py-10 px-5 md:px-0'>
        <div className='container mx-auto max-w-[1320px] grid grid-cols-1 md:grid-cols-2'>
            <div>
                <h3 className='text-[2.25rem] font-semibold'>สถิและค่าต่างๆของ <br/><span className='text-[#4CAF]'>เว็บคามุยบัค</span></h3>
                <p>ยอดที่เห็นเป็นยอด ณ ปัจจุบันแบบเรียลไทม์</p>
            </div>
                <div className='grid grid-cols-1 md:grid-cols-2 text-center md:text-left'>
                    <div className='flex flex-col md:flex-row items-center '>
                        <img className='w-15 m-5 ' src={stat1} alt="" />
                        <div >
                            <h4 className='text-[1.75rem] text-[#4D4D4D] font-bold'>205,350</h4>
                            <p>member</p>
                        </div>
                    </div>
                      <div className='flex flex-col md:flex-row items-center '>
                        <img className='w-15 m-5'  src={stat2} alt="" />
                        <div>
                            <h4 className='text-[1.75rem] text-[#4D4D4D] font-bold'>30</h4>
                            <p>จำนวนเกมที่รองรับ</p>
                        </div>
                    </div>
                     <div className='flex flex-col md:flex-row items-center '>
                        <img className='w-15 m-5'  src={stat3} alt="" />
                        <div>
                            <h4 className='text-[1.75rem] text-[#4D4D4D] font-bold'>3 ปี</h4>
                            <p>จำนวนปีที่เปิดให้บริการ</p>
                        </div>
                    </div>
                     <div className='flex flex-col md:flex-row items-center '>
                        <img className='w-15 m-5'  src={stat4} alt="" />
                        <div>
                            <h4 className='text-[1.75rem] text-[#4D4D4D] font-bold'>2000+</h4>
                            <p>รีวิวและการให้คะแนน</p>
                        </div>
                    </div>
                </div>
        </div>
    </div>
  )
}

export default Stat