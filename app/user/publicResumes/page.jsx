'use client'

import Loading from '@/app/Loading';
import useResumeStore from '@/app/store/useResumeStore'
import { ResumeColors } from '@/public/assests';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react'

const PublicResumes = () => {
  const { getPublicAllResumes, publicResumeLoading } = useResumeStore();
  const [resumes, setResumes] = useState([]);
  const [msg, setMsg] = useState('');
  const router = useRouter();

  useEffect(() => {
    const gettingResumes = async () => {
      const res = await getPublicAllResumes()
      if (res && res.success) {
        setResumes(res.resumes)
      }
      else if (res) {
        setMsg(res.message);
      }
    }
    gettingResumes();
  }, [])

  return (
    <div className='md:p-5 min-h-screen pb-20'>
      <div className="flex flex-col gap-1">
        <h1 className='text-lg font-semibold text-slate-800'>Community Public Resumes</h1>
        <p className='text-sm text-slate-600'>Explore publicly shared resumes and discover modern resume styles and formats.</p>
        <p className='text-green-600 font-medium'>Total Public Resumes - {resumes?.length || ''}</p>
      </div>

      {
        resumes?.length === 0 &&
        <p className='mt-5 text-slate-600'>{msg}</p>
      }
      <div className="md:gap-5 mt-5 md:mt-8 gap-3 grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2">
        {
          resumes?.map((resume, index) => {
            const baseColor = ResumeColors[index % ResumeColors.length];

            return (
              <div
                onClick={() => router.push(`/user/publicResumeView/${resume._id}`)}
                key={resume._id}
                style={{ background: `linear-gradient(135deg, ${baseColor}20, ${baseColor}30)`, borderColor: baseColor + '40' }}
                className="group relative border hover:drop-shadow-xl font-medium cursor-pointer hover:scale-105 transition-all duration-300 flex flex-col items-center px-5 md:py-10 py-7 bg-white rounded-lg"
              >

                <div className="flex flex-col items-center">
                  <h1 className='text-gray-800 text-lg md:whitespace-nowrap capitalize'>
                    {resume?.title === "" ? 'Untitled resume' : resume?.title}
                  </h1>
                  {
                    resume?.userName &&
                    <h1 className='text-xs capitalize text-gray-500 whitespace-nowrap mt-2'>
                      Created by {resume?.userName}
                    </h1>
                  }
                  <p className='text-xs text-gray-500 whitespace-nowrap'>Updated on 9 Jan 2026</p>
                </div>


                <p className='absolute bottom-2 right-3 md:opacity-0 md:group-hover:opacity-100 transition-all text-xs md:text-gray-800 text-gray-500'>{resume.public ? 'Public' : 'Private'}</p>

              </div>
            )
          })
        }
      </div>
      {
        publicResumeLoading &&
        <Loading title='Fetching resume...' />
      }
    </div>
  )
}

export default PublicResumes