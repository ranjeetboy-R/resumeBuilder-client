import React from 'react'

const Loader = () => {
  return (
    <div className="w-full h-full fixed top-0 left-0 flex justify-center items-center flex-col bg-gray-200">
        <div className="border-4 w-10 h-10 rounded-full border-transparent border-t-gray-800 border-l-gray-800 border-r-gray-300 border-b-gray-300 animate-spin"></div>
        <h1 className='mt-2 text-gray-700'>Fetching resume...</h1>
    </div>
  )
}

export default Loader