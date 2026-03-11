"use client"
import HeroSection from '@/components/HeroSection'
import React from 'react'

const page = () => {
  return (
    <main>
      <HeroSection />

      {/* A little feature section */}
      <section className='py-20 px-6 bg-black'>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 text-center">
          <div className="p-6 border border-white/10 rounded-xl">
            <h3 className='text-xl font-semibold mb-3'>
              Tools
            </h3>
            <p className="text-gray-400">
              Access the most useful development tooles and documention here in one place.
            </p>
          </div>

          <div className="p-6 border border-white/10 rounded-xl">
            <h3 className="text-xl font-semibold mb-3">
              Learn Faster
            </h3>
            <p className="text-gray-400">
              Discover resources that helps you learn Fast.
            </p>
          </div>

          <div className="p-6 border border-white/10 rounded-xl">
            <h3 className="text-xl font-semibold mb-3">
              Stack
            </h3>
            <p className="text-gray-400">
              Developed using the latest Next.js App Router.
            </p>
          </div>
        </div>
        <p className='pt-10 text-center italic'>Developed by Teelight • <a href="https://dev-tijesunimi.vercel.app">View Portfolio</a></p>
      </section>
    </main>
  )
}

export default page