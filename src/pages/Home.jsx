import React from 'react'
import Video from '../components/home/Video'
import HomeHerotext from '../components/home/HomeHerotext'
import HomeBottomText from '../components/home/HomeBottomText'
import Navbar from '../components/Navigation/Navbar'

const Home = () => {
  return (
    <div>   
      <div className='h-screen w-screen fixed '>
        <Video />
      </div>
      <div className="h-screen w-screen relative pb-5 overflow-hidden flex flex-col justify-between">
        <HomeHerotext />
        <HomeBottomText />
      </div>
    </div>
  )
}

export default Home