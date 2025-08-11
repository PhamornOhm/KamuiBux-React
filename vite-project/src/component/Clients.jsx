import React from 'react'
import roblox1 from '../assets/brainrot.jpg'
import roblox2 from '../assets/bloxfruit.jpg'
import roblox3 from '../assets/prospecting.png'
import roblox4 from '../assets/growgarden.jpg'
import roblox5 from '../assets/squidgame.jpg'
import roblox6 from '../assets/robux.jpg'
import roblox7 from '../assets/judpakjai.jpg'

const clientsImgLogo = [roblox1, roblox2, roblox3, roblox4, roblox5, roblox6, roblox7];

function Clients() {
  return (
    
    <div className='container mx-auto max-w-[1320px] py-10 text-center '>
      <h2 className='text-[2.25rem] font-semibold text-[#4D4D4D]'>ตัวเลือกเกมอื่นๆ</h2>
      <p className='text-[#717171]'>สามารถเลือกเติมเกมได้เลยนะครับ</p>
      

      <ul className='flex flex-wrap justify-center items-center gap-4 my-10 px-4' data-aos="fade-up">
        {clientsImgLogo.map((client, index) => (
          <li key={index} className="flex-shrink-0">
        
            <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <img 
                className="w-full h-full object-cover cursor-pointer hover:scale-105 transition-transform duration-300" 
                src={client} 
                alt={`Game ${index + 1}`} 
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  
  )
}

export default Clients