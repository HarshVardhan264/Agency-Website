import React from 'react'

const ProjectCard = ({image1, image2}) => {
    return (
        <>
            <div className="relative group lg:w-1/2 rounded-none transition-all hover:rounded-[60px] overflow-hidden h-full">
                <img className='h-full w-full object-cover ' src={image1} alt="" />
                <div className='opacity-0 group-hover:opacity-100 absolute top-0 flex items-center justify-center left-0 h-full w-full bg-black/20'>
                    <h3 className='uppercase text-5xl xl:text-7xl font-[font2] border-3 border-white text-white rounded-[60px] px-7 py-1 pt-3 backdrop-blur-sm'>Vior le projet</h3>
                </div>
            </div>
            <div className="relative group lg:w-1/2 rounded-none transition-all hover:rounded-[60px] overflow-hidden h-full">
                <img className='h-full w-full object-cover ' src={image2} alt="" />
                <div className='opacity-0 group-hover:opacity-100 absolute top-0 flex items-center justify-center left-0 h-full w-full bg-black/20'>
                    <h3 className='uppercase text-5xl xl:text-7xl font-[font2] border-3 border-white text-white rounded-[60px] px-7 py-1 pt-3 backdrop-blur-sm'>Vior le projet</h3>
                </div>
            </div>
        </>
    )
}

export default ProjectCard