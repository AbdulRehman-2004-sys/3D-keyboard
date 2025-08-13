"use client"

import Link from 'next/link'
import React, { useEffect } from 'react'
import { MdKeyboardDoubleArrowDown } from 'react-icons/md'
import TypingText from '../TypingText'
import SplineScene from '../SplineScene'

const Hero = () => {

  useEffect(() => {
    const handleScroll = () => {
      const heroElement = document.getElementById('hero');
      if (heroElement) {
        const rect = heroElement.getBoundingClientRect();
        const isInView = rect.top >= 84 && rect.bottom >= window.innerHeight;
        document.body.style.overflow = isInView ? 'hidden' : 'auto';
      }
    };

    window.addEventListener('scroll', handleScroll);

    handleScroll();

    // Clean up the event listener on component unmount
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.body.style.overflow = 'auto'; // Re-enable scroll on unmount
    };
  }, []);

  return (
    <div id="hero" className='relative h-screen w-full'>
      <SplineScene />
      <div className='w-[30%] absolute top-[20%] md:top-[30%] left-4 md:left-16 flex flex-col gap-5'>

        <div>
          <TypingText text='Your keyboard' textStyles='text-5xl md:text-6xl font-bold' />
          <TypingText text='your comfort!' textStyles='text-5xl md:text-6xl font-bold' />
        </div>

        <p className='text-white text-sm w-[90vw] md:w-full'>Discover a keyboard designed for both style and functionality, providing unmatched comfort and efficiency for your everyday tasks.</p>

        <div className='flex flex-row gap-6 mt-4 w-[80vw]'>
          <Link href="#preview" className='w-36 flex  justify-center py-3 rounded-xl text-xs bg-gradient font-bold border border-white'>Buy keyboard</Link>
          <Link href='#features' className='w-36 flex justify-center py-3 rounded-xl text-xs border-[1px] border-white font-bold'>See more</Link>
        </div>

      </div>

      <Link href='#preview' className='absolute bottom-0 left-1/2 transform -translate-x-1/2 flex flex-row items-top px-6 py-2 mx-auto mb-16 mt-auto border-[1px] border-slate-400 rounded-xl text-sm text-slate-400'>

        <MdKeyboardDoubleArrowDown className='w-4 h-4 mr-2 animate-ping' />
        <span>click to scroll</span>
        <MdKeyboardDoubleArrowDown className='w-4 h-4 ml-2 animate-ping' />

      </Link>
    </div>
  )
}

export default Hero
