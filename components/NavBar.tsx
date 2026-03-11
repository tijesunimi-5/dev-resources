import Link from 'next/link'
import React from 'react'

const NavBar = () => {
  return (
    <nav className='w-full border-b border-white/10 bg-black/80 sticky top-0 z-50 backdrop-blur-md'>
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <Link href={'/'} className='text-xl font-bold tracking-wide'>
          <span className='text-white'>Dev</span> <span className='text-orange-500'>Hub</span>
        </Link>

        <div className="flex gap-6 text-sm font-medium">
          <Link href={'/'} className='text-gray-300 hover:text-orange-500 transition'>Home</Link>

          <Link href={'/resources'} className='text-gray-300 hover:text-orange-500 transition'>Resources</Link>

          <Link href={'https://github.com/tijesunimi-5'} className='text-gray-300 hover:text-orange-500 transition'>GitHub</Link>
        </div>
      </div>
    </nav>
  )
}

export default NavBar
