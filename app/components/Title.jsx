import React from 'react'

const Title = ({title, description}) => {
  return (
    <div className="flex flex-col max-w-xl mt-5 items-center gap-2">
        <h1 className='text-3xl font-medium text-gray-800'>{title}</h1>
        <p className='text-sm text-center text-gray-600 font-light'>{description}</p>
    </div>
  )
}

export default Title