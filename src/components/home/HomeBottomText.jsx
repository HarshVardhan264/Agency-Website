import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  return (
    <div className='font-[font2] flex items-center justify-center gap-5 uppercase text-white '>
        <div className='text-[5.5vw] hover:border-[#D3FD50] hover:text-[#D3FD50] h-30  flex items-center border-3 border-white rounded-full px-12'>
            <Link className='mt-5' to="/projects">Projects</Link>
        </div>
        <div className='text-[5.5vw] hover:border-[#D3FD50] hover:text-[#D3FD50] h-30 flex items-center border-3 border-white rounded-full px-12'>
        <Link className='mt-5' to="/agence">Agence</Link>
        </div>
    </div>
  )
}

export default HomeBottomText