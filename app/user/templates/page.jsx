import { dummyResumesData, templates, templatesPreview } from '@/public/assests'
import Image from 'next/image'
import React from 'react'

const Template = () => {

  return (
    <div className="flex flex-col mt-3 md:p-5 mb-20">
      <div className="flex flex-col gap-1">
        <h1 className='text-lg font-semibold text-slate-800'>Professional Resume Templates</h1>
        <p className='text-sm text-slate-600'>Pick a modern template and build your professional resume effortlessly.</p>
      </div>
      <div className="flex flex-wrap justify-center gap-5 mt-10">
        {
          templatesPreview?.map((template) => (
            <div className="flex flex-col hover:-translate-y-1.5 items-center cursor-pointer overflow-hidden border border-slate-300 hover:border-slate-400 hover:shadow-lg rounded-xl p-5 transition-all " key={template.id}>
              <h1 className='w-full font-semibold text-slate-600 mb-2'>{template.name}</h1>
              <div className="md:w-60 w-50 md:h-87.5 h-75 overflow-hidden">
                <Image
                  src={template.preview}
                  width={250}
                  height={300}
                  quality={75}
                  unoptimized
                  alt={template.name}
                  className="w-full h-auto rounded-lg object-cover"
                />
              </div>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Template