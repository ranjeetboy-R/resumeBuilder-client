"use client"

import { useEffect, useState } from 'react'
import { ArrowLeft, Briefcase, ChevronLeft, ChevronRight, DownloadIcon, EyeIcon, EyeOff, FileText, FolderIcon, GraduationCap, LoaderCircle, Share2Icon, Sparkles, User } from 'lucide-react'
import toast from 'react-hot-toast'
import { Spin } from 'antd'
import Link from 'next/link'
import PersonalInfoForm from '../../userComponents/PersonalInfoForm'
import ProfessionalSummaryForm from '../../userComponents/ProfessionalSummaryForm'
import ExperienceForm from '../../userComponents/ExperienceForm'
import EducationForm from '../../userComponents/EducationForm'
import ProjectForm from '../../userComponents/ProjectForm'
import SkillsForm from '../../userComponents/SkillsForm'
import ResumePreview from '../../userComponents/ResumePreview'
import TemplateSelector from '../../userComponents/TemplateSelector'
import ColorPicker from '../../userComponents/ColorPicker'
import useResumeStore from '@/app/store/useResumeStore'
import html2canvas from 'html2canvas-pro'
import useUserStore from '@/app/store/useUserStore'

const ResumeBuilder = ({ params }) => {
  const [saveLoading, setSaveLoading] = useState(false)
  const [userResumeId, setUserResumeId] = useState(null)
  const [activeSectionIndex, setActiveSectionIndex] = useState(0)
  const [removeBackground, setRemoveBackground] = useState(false)

  const { getResumeById, resumeByIdLoading, updateResume } = useResumeStore();

  useEffect(() => {

    const getResumeId = async () => {
      const { resumeId } = await params;
      if (resumeId) {
        setUserResumeId(resumeId);
      }
    };
    getResumeId();
  }, [params]);

  const [resumeData, setResumeData] = useState({
    title: '',
    personal_info: {},
    professional_summary: '',
    experience: [],
    education: [],
    project: [],
    skills: [],
    template: 'classic',
    accent_color: '#3B82F6',
    public: false
  })

  const capitalize = (text = "") =>
    text.charAt(0).toUpperCase() + text.slice(1);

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

  const sections = [
    { id: "personal", name: "Personal Info", icon: User },
    { id: "summary", name: "Summary", icon: FileText },
    { id: "experience", name: "Experience", icon: Briefcase },
    { id: "education", name: "Education", icon: GraduationCap },
    { id: "projects", name: "Projects", icon: FolderIcon },
    { id: "skills", name: "Skills", icon: Sparkles },
  ]

  const activeSection = sections[activeSectionIndex]

  const changeResumeVisibility = async () => {
    try {
      const formData = new FormData();
      formData.append('resumeId', userResumeId)
      formData.append('resumeData', JSON.stringify({ public: !resumeData.public }))

      const res = await updateResume(formData);
      if (res?.success) {
        setResumeData({ ...resumeData, public: !resumeData.public })
      }
    }
    catch (error) {
      toast.error(error?.response?.data?.message || 'Internal Server Error')
    }
  }

  const handleShare = () => {
    const frontendUrl = window.location.href.split('/user/')[0];
    const resumeUrl = frontendUrl + '/shareResume/' + userResumeId;

    if (navigator.share) {
      navigator.share({ 
        url: resumeUrl, 
        title: `${resumeData?.title || 'My Resume'}`,
        text: "Check out my professional resume",
      })
    }
    else {
      alert("Share not supported on this browser.")
    }
  }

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

  const saveResume = async () => {
    let updatedResumeData = structuredClone(resumeData)

    // remove image from updatedResumeData
    if (typeof resumeData.personal_info.image === 'object') {
      delete updatedResumeData.personal_info.image
    }

    const formData = new FormData();
    formData.append("resumeId", userResumeId)
    formData.append("resumeData", JSON.stringify(updatedResumeData))
    removeBackground && formData.append("removeBackground", "yes");
    typeof resumeData.personal_info.image === 'object' && formData.append("image", resumeData.personal_info.image)

    const res = await updateResume(formData);

    if (res?.success) {
      setResumeData(res.resume)
    }
  }

  return (
    <div className="bg-gray-50 flex flex-col min-h-screen p-5 w-full">
      <Link href={'/user'} className='text-gray-400 hover:text-gray-600 transition-all text-sm font-medium mb-5 flex items-center gap-1'>
        <ArrowLeft size={15} /> Back to Dashboard
      </Link>

      <div className="grid lg:grid-cols-12 gap-5">

        {/* Left Panel - Form */}
        <div className="relative lg:col-span-5 overflow-hidden">
          <div className="bg-white shadow-sm border border-gray-200 p-6 pt-1">
            {/* Progress bar using activeSectionIndex */}
            <hr className='absolute top-0 left-0 right-0 border-2 border-gray-200' />
            <hr className='absolute top-0 left-0 h-1 bg-linear-to-r from-green-50 to-green-600 border-none transition-all duration-1000' style={{ width: `${activeSectionIndex * 100 / (sections.length - 1)}%` }} />

            {/* Section Navigation */}
            <div className="flex justify-between items-center mb-6 border-b border-gray-300 py-2">
              <div className="flex items-center gap-2">

                <TemplateSelector
                  selectedTemplate={resumeData.template}
                  onChange={(template) => setResumeData(prev => ({ ...prev, template }))}
                />

                <ColorPicker
                  selectedColor={resumeData.accent_color}
                  onChange={(color) => setResumeData(prev => ({ ...prev, accent_color: color }))}
                />

              </div>

              <div className="flex items-center">
                {activeSectionIndex !== 0 &&
                  (
                    <button onClick={() => setActiveSectionIndex((prevIndex) => Math.max(prevIndex - 1, 0))} className='flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-all' disabled={activeSectionIndex === 0}>
                      <ChevronLeft size={15} /> Previous
                    </button>
                  )
                }

                <button onClick={() => setActiveSectionIndex((prevIndex) => Math.min(prevIndex + 1, sections.length - 1))} className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-all ${activeSectionIndex === sections.length - 1 && 'opacity-50'}`} disabled={activeSectionIndex === sections.length - 1}>
                  Next <ChevronRight size={15} />
                </button>
              </div>
            </div>

            {/* Form Content */}
            <div className="space-y-6">
              {
                activeSection.id === 'personal' && (
                  <PersonalInfoForm
                    data={resumeData.personal_info}
                    onChange={(data) => setResumeData(prev => ({ ...prev, personal_info: data }))}
                    removeBackground={removeBackground}
                    setRemoveBackground={setRemoveBackground}
                  />
                )
              }

              {activeSection.id === 'summary' && (
                <ProfessionalSummaryForm data={resumeData.professional_summary} onChange={(data) => setResumeData(prev => ({ ...prev, professional_summary: data }))} setResumeData={setResumeData} />
              )}

              {activeSection.id === 'experience' && (
                <ExperienceForm data={resumeData.experience} onChange={(data) => setResumeData(prev => ({ ...prev, experience: data }))} />
              )}

              {activeSection.id === 'education' && (
                <EducationForm data={resumeData.education} onChange={(data) => setResumeData(prev => ({ ...prev, education: data }))} />
              )}

              {activeSection.id === 'projects' && (
                <ProjectForm data={resumeData.project} onChange={(data) => setResumeData(prev => ({ ...prev, project: data }))} />
              )}

              {activeSection.id === 'skills' && (
                <SkillsForm data={resumeData.skills} onChange={(data) => setResumeData(prev => ({ ...prev, skills: data }))} />
              )}
            </div>

            <div className="flex justify-end w-full">
              <button disabled={saveLoading} onClick={() => toast.promise(saveResume, { loading: 'Saving...' })} className="flex disabled:opacity-50 disabled:cursor-not-allowed items-center gap-2 bg-linear-to-br from-green-500 to-green-700 ring-green-300 hover:scale-105 text-green-100 ring hover:ring-green-400 transition-all rounded-md px-6 py-2 mt-6 text-sm">
                {saveLoading && <LoaderCircle className='animate-spin text-gray-300' />}
                {saveLoading ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>

        {/* Right Panel - Preview */}
        <div className="lg:col-span-7 max-lg:mt-6">
          <div className="relative w-full">
            <div className="absolute bottom-3 left-0 right-0 flex items-center md:justify-end justify-center gap-2">
              {resumeData.public && (
                <button onClick={handleShare} className="flex items-center py-2 px-4 gap-2 text-xs bg-linear-to-br from-teal-100 to-teal-200 text-teal-600 rounded-lg ring-teal-300 hover:ring transition-colors">
                  <Share2Icon className='size-4' /> Share
                </button>
              )}

              <button onClick={changeResumeVisibility} className="flex items-center py-2 px-4 gap-2 text-xs bg-linear-to-br from-purple-100 to-purple-200 text-purple-600 rounded-lg ring-purple-300 hover:ring transition-colors">
                {
                  resumeData?.public ?
                    <EyeIcon className='size-4' />
                    :
                    <EyeOff className='size-4' />
                }
                {resumeData.public ? 'Public' : 'Private'}
              </button>

              <button onClick={downloadResumePdf} className="flex items-center py-2 px-4 gap-2 text-xs bg-linear-to-br from-green-100 to-green-200 text-green-600 rounded-lg ring-green-300 hover:ring transition-colors">
                <DownloadIcon className='size-4' /> Download Pdf
              </button>

              <button onClick={downloadResumeImage} className="flex items-center py-2 px-4 gap-2 text-xs bg-linear-to-br from-green-100 to-green-200 text-green-600 rounded-lg ring-green-300 hover:ring transition-colors">
                <DownloadIcon className='size-4' /> Download Image
              </button>
            </div>
          </div>

          <ResumePreview data={resumeData} template={resumeData.template} accentColor={resumeData.accent_color} />
        </div>
      </div>

      {
        resumeByIdLoading &&
        <div className="fixed top-0 left-0 bg-black/40 z-50 w-full h-full flex justify-center items-center ">
          <div className="flex flex-col justify-center gap-5 bg-black/50 py-5 px-10 rounded-2xl">
            <Spin size='large' />
            <h1 className='text-gray-200'>Fetching Data...</h1>
          </div>
        </div>
      }
    </div>
  )
}

export default ResumeBuilder