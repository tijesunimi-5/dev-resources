import Link from 'next/link'
import React from 'react'

interface ButtonProp {
  link: string;
  children: string;
  className?: string
}

const Button = ({link, children, className}: ButtonProp) => {
  return (
    <Link href={link} className='btn-primary bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-semibold'>
      {children}
    </Link>
  )
}

export default Button
