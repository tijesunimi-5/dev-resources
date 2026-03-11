import { resources } from '@/resources';
import Link from 'next/link';
import React from 'react'

type Props = {
  params: Promise<{
    slug: string
  }>
}

const page = async ({ params }: Props) => {
  const { slug } = await params
  console.log(slug)

  const resource = resources.find((r) => r.slug === slug)

  if (!resource) {
    return (
      <div className='p-10 text-center'>
        Resource not found
      </div>
    )
  }

  return (
    <div className='max-w-3xl mx-auto px-6 py-20'>
      <h1 className='text-4xl font-bold text-orange-500'>{resource.name}</h1>

      <span className="inline-block mt-3 text-sm bg-orange-500/10 text-orage-400 px-3 py-1 rounded-full"></span>

      <p className="mt-6 text-gray-400 leading-relaxed mb-6">
        {resource.description}
      </p>

      <a href={resource.link} target='_blank' className='bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition'>
        Visit Resource
      </a>

      <Link href={'/resources'} className='border border-white/20 px-6 rounded-lg hover:border-orange-500 transition py-3 ml-5'>Back</Link>
    </div>
  )
}

export default page
