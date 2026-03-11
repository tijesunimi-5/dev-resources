"use client"
import Link from 'next/link'
import React from 'react'
import Button from './Button'

const HeroSection = () => {
  return (
    <section className='hero-gradient min-h-[80vh] flex items-center justify-center text-center px-6'>
      <div className='max-w-3xl'>
        <h1 className='text-5xl md:text-6xl font-bold hero-glow'>
          Developer Resource Hub
        </h1>

        <p className="mt-6 text-lg text-gray-20">
          Discover powerful tools, documentation, and platforms that help developers build faster and smarter.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <Button link={'/resources'} >
            Explore Resources</Button>

          <Link href={'https://github.com/tijesunimi-5'} className="border border-white/30 px-8 py-3 rounded-xl hover:bg-white/10">View on GitHub</Link>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
