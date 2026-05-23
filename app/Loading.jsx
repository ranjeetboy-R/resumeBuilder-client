import { Loader } from 'lucide-react'
import React from 'react'

const Loading = ({color, size = '30px'}) => {
  return (
    <div className='fixed top-0 left-0 w-full h-screen overflow-hidden bg-zinc-900/20 flex items-center justify-center'>
        <Loader style={{width: size, height: size, color: color}} className={`animate-spin`} />
    </div>
  )
}

export default Loading