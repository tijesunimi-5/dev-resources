import React from 'react'
import ResourceCard from '@/components/ResourceCard'
import { resources } from '@/resources'

const page = () => {

  return (
    <div className='flex min-h-screen p-6 flex-col gap-5'>
      {resources.map(resource => (
        <div key={resource.slug} className=''>
          <ResourceCard  name={resource.name} category={resource.category} description={resource.description} slug={resource.slug} link={resource.link} />
        </div>
      ))}
    </div>
  )
}

export default page
