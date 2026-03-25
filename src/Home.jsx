import React from 'react'

import Hero from './Hero'
import Features from './Features'
import Community from './Community'
import Popular from './Popular'
import Connect from './Connect'
import Navbar from './Navbar'
import Footer from './Footer'


function Home() {
  return (
    <div className="bg-gray-900 text-white min-h-screen pt-16">
      
      
      <Hero />
      <Features />
      
      <Community />
      <Popular />
      <Connect />
      <Footer />
      
      
      
    </div>
  )
}

export default Home