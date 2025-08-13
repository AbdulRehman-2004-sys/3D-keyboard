"use client"

import Link from 'next/link'
import { FaCartShopping } from 'react-icons/fa6'
import Logo from '../Logo'
import { useCart } from './Cart'

const Navbar = () => {
  const { toggleCart } = useCart();
  return (
      <div className='w-full px-16 absolute top-0 left-0 z-50 flex justify-between items-center p-8 mx-auto'>
        <Logo size='lg'/>
        <div className='flex flex-row gap-8 items-center'>
          <Link href='#preview' className='hidden md:block font-semibold text-sm text-slate-200 '>Catalog</Link>
          <Link href='#features' className='hidden md:block font-semibold text-sm text-slate-200 '>Features</Link>
          <Link href='#reviews' className='hidden md:block font-semibold text-sm text-slate-200 '>Reviews</Link>
        </div>
        <FaCartShopping className='w-6 h-6 text-slate-400 cursor-pointer' onClick={toggleCart}
        />
      </div>
  )
}

export default Navbar
