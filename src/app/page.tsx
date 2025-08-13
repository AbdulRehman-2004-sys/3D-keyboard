import React from 'react'
import Cart from '@/components/sections/Cart'
import Navbar from '@/components/sections/Navbar'
import Hero from '@/components/sections/Hero'

import { Toaster } from "react-hot-toast"
import Products from '@/components/sections/Products'
import Features from '@/components/sections/Features'
import Reviews from '@/components/sections/Reviews'
import Sale from '@/components/sections/Sale'
import Footer from '@/components/sections/Footer'

const page = () => {
  return (
    <main className='bg-slate-950 w-full overflow-x-hidden'>
      <Toaster />
      <Cart />
      <Navbar />
      <Hero />
      <Products />
      <Features />
      <Reviews />
      <div className="bg-stone-800">
        <Sale />
        <Footer />
      </div>
    </main>
  )
}

export default page
