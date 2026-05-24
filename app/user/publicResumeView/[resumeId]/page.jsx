'use client'

import React, { useEffect, useState } from 'react'
import { ArrowLeft, ArrowLeftIcon } from 'lucide-react'
import { Empty } from 'antd'
import useResumeStore from '@/app/store/useResumeStore'
import ResumePreview from '../../userComponents/ResumePreview'
import Link from 'next/link'
import Loading from '@/app/Loading'

const Preview = ({ params }) => {
  const { getPublicResumeById } = useResumeStore();
  const [userResumeId, setUserResumeId] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [resumeData, setResumeData] = useState(null)

  useEffect(() => {
    const getResumeId = async () => {
      const { resumeId } = await params;
      if (resumeId) {
        setUserResumeId(resumeId);
      }
    };
    getResumeId();
  }, [params]);

  useEffect(() => {
    const loadExistingResume = async () => {
      if (userResumeId) {
        const res = await getPublicResumeById(userResumeId);

        if (res?.success) {
          setResumeData(res.resume)
          document.title = res.resume?.title?.toUpperCase() || 'Resume Builder'
        }
      }
    }
    loadExistingResume()
  }, [userResumeId])

  return resumeData ?
    (
      <div className="max-w-3xl mx-auto pb-10">
        <Link href={'/user/publicResumes'} className='text-gray-400 hover:text-gray-600 transition-all text-sm font-medium mb-5 flex items-center gap-1'>
          <ArrowLeft size={15} /> Back
        </Link>
        <ResumePreview
          data={resumeData}
          template={resumeData.template}
          accentColor={resumeData.accent_color}
          classes='py-4 bg-white shadow-lg'
        />
      </div>
    )
    :
    (
      <div>
        {isLoading ?
          <Loading title="Fetching resume..." />
          :
          <div className="flex flex-col items-center justify-center h-screen">
            <Empty description="Something went wrong!" />
            <p className='text-center text-6xl text-gray-600 font-medium'>Resume not found</p>
            <Link to="/app" className='mt-6 bg-green-500 hover:bg-green-600 text-white rounded-full px-6 py-5 h-9 m-1 ring-offset-1 ring-1 ring-green-400 flex items-center transition-colors'>
              <ArrowLeftIcon className='mr-2 size-4' />
              Go to home page
            </Link>
          </div>
        }
      </div>
    )
}

export default Preview