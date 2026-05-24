'use client'

import React, { useEffect, useState } from 'react'
import { ArrowLeftIcon, DownloadIcon } from 'lucide-react'
import { Empty } from 'antd'
import Link from 'next/link'
import ResumePreview from '@/app/user/userComponents/ResumePreview'
import useResumeStore from '@/app/store/useResumeStore'
import html2canvas from 'html2canvas-pro'

const handleSharePage = ({ params }) => {
  const { getResumeById } = useResumeStore();
  const [userResumeId, setUserResumeId] = useState(null)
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

  const downloadResumePdf = () => {
    window.print();
  }

  const downloadResumeImage = async () => {
    const resume = document.getElementById("resume-preview");

    if (!resume) return;

    try {
      const canvas = await html2canvas(resume, {
        scale: 3,
        useCORS: true,
        backgroundColor: "#ffffff",
      });

      const image = canvas.toDataURL("image/png", 1.0);

      const link = document.createElement("a");

      link.href = image;
      link.download = "resume.png";

      link.click();

    } catch (error) {
      toast.error('Internal server error')
    }
  };

  useEffect(() => {
    const loadExistingResume = async () => {
      if (userResumeId) {
        const res = await getResumeById(userResumeId);

        if (res?.success) {
          setResumeData(res.resume)
          document.title = capitalize(res.resume?.title) || 'Resume Builder'
        }
      }
    }
    loadExistingResume()
  }, [userResumeId])

  return resumeData ?
    (
      <div className="max-w-3xl flex flex-col mx-auto p-10">
        {
          (resumeData?.isPaid && resumeData?.downloadEnabled) &&
          <div className="flex items-center justify-end gap-5 mb-5">
            <button onClick={downloadResumeImage} className="flex items-center py-2 px-4 gap-2 text-xs border border-slate-300 hover:bg-linear-to-br from-blue-100 to-blue-200 text-green-600 rounded-lg transition-all">
              <DownloadIcon className='size-4' /> Download Image
            </button>

            <button onClick={downloadResumePdf} className="flex items-center py-2 px-4 gap-2 text-xs bg-linear-to-br from-green-100 to-green-200 text-green-600 rounded-lg ring-green-300 hover:ring transition-colors">
              <DownloadIcon className='size-4' /> Download Pdf
            </button>
          </div>
        }

        <div className="rounded-xl shadow-lg shadow-black/20 overflow-hidden">
          <ResumePreview
            data={resumeData}
            template={resumeData.template}
            accentColor={resumeData.accent_color}
            classes='py-4 bg-white shadow-lg'
          />
        </div>
      </div>
    )
    :
    (
      <div className="flex flex-col items-center justify-center h-screen">
        <Empty description="Something went wrong!" />
        <p className='text-center text-2xl text-gray-600 font-medium'>Resume not found</p>
        <Link href="/" className='mt-6 bg-green-500 hover:bg-green-600 text-white rounded-full px-6 py-5 h-9 m-1 text-sm ring-offset-1 ring-1 ring-green-400 flex items-center transition-colors'>
          <ArrowLeftIcon className='mr-2 size-4' />
          Go to home page
        </Link>
      </div>
    )
}

export default handleSharePage