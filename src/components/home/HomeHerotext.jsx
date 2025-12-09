import React from 'react'
import Video from './Video'

const HomeHerotext = () => {
    return (
        <div className='lg:pt-5 font-[font1] uppercase text-center text-white '>
            <div className='text-[9.5vw] flex items-center justify-center leading-[8vw]'>L'étincelle </div>
            <div className='text-[9.5vw] flex items-start justify-center leading-[8vw]'>
                qui
                <div className='h-[8vw] w-[19vw] -mt-2 rounded-full overflow-hidden '>
                    <Video />
                </div>
                génère
            </div>
            <div className='text-[9.5vw] flex items-center justify-center leading-[8vw]'>la créativité </div>

        </div>
    )
}

export default HomeHerotext