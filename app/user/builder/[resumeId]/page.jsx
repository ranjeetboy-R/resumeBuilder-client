"use client"

import { useEffect, useState } from 'react'
import { ArrowLeft, Briefcase, ChevronLeft, ChevronRight, DownloadIcon, EyeIcon, EyeOff, FileText, FolderIcon, GraduationCap, IndianRupee, LoaderCircle, Share2Icon, Sparkles, User } from 'lucide-react'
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
import usePaymentStore from '@/app/store/usePaymentStore'
import jsPDF from 'jspdf'

const ResumeBuilder = ({ params }) => {
  const [saveLoading, setSaveLoading] = useState(false)
  const [userResumeId, setUserResumeId] = useState(null)
  const [activeSectionIndex, setActiveSectionIndex] = useState(0)
  const [removeBackground, setRemoveBackground] = useState(false)

  const { getResumeById, resumeByIdLoading, updateResume } = useResumeStore();
  const { handlePayment } = usePaymentStore();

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
    toast("बेहतर अनुभव के लिए Desktop Mode का इस्तेमाल करें", {
      icon: "💡",
      style: {
        width: "400px",
        maxWidth: "90%",
      },
    });
  }, [])

  const emptyData = {
    title: '',
    personal_info: {},
    professional_summary: '',
    experience: [],
    education: [],
    project: [],
    skills: [],
    template: 'classic',
    accent_color: '#3B82F6',
    public: false,
    isPaid: false,
    downloadEnabled: false
  }

  const [resumeData, setResumeData] = useState(emptyData);
  const [changeDitect, setChangeDitect] = useState(emptyData);

  const capitalize = (text = "") =>
    text.charAt(0).toUpperCase() + text.slice(1);

  const loadExistingResume = async () => {
    if (userResumeId) {
      const res = await getResumeById(userResumeId);
      if (res?.success) {
        setResumeData(res.resume);
        setChangeDitect(res.resume);
        document.title = capitalize(res.resume?.title) || 'Resume Builder'
      }
    }
  }

  useEffect(() => {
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
      toast.error("Share not supported on this browser.")
    }
  }

  const downloadResumePdf = async () => {
    const resume = document.getElementById("resume-preview");

    if (!resume) return;

    try {
      // Wait for fonts/images to fully load
      await document.fonts.ready;

      const canvas = await html2canvas(resume, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
        logging: false,

        // 🔥 IMPORTANT FIXES
        allowTaint: false,
        foreignObjectRendering: false,

        // helps shadow rendering
        removeContainer: false,
      });

      const imgData = canvas.toDataURL("image/png", 1.0);

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "pt",
        format: "a4",
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      const imgWidth = canvas.width;
      const imgHeight = canvas.height;

      // Proper scaling (MOST IMPORTANT FIX)
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);

      const imgX = (pdfWidth - imgWidth * ratio) / 2;

      pdf.addImage(
        imgData,
        "PNG",
        imgX,
        0,
        imgWidth * ratio,
        imgHeight * ratio
      );

      pdf.save("resume.pdf");
    } catch (error) {
      console.log("PDF Error:", error);
    }
  };

  const downloadResumeImage = async () => {
    if (resumeData?.isPaid && resumeData?.downloadEnabled) {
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
      setResumeData(res.resume);
      setChangeDitect(res.resume);
    }
  }

  const paymentButton = async () => {
    if (!userResumeId) return;
    const res = await handlePayment(userResumeId);
    if (res?.success) {
      await loadExistingResume();
    }
  }

  const detectIsChanges = JSON.stringify(resumeData) !== JSON.stringify(changeDitect)

  return (
    <div className="flex justify-center min-h-screen w-full mb-20">
      <div className="grid lg:grid-cols-12 gap-5">

        {/* Left Panel - Form */}
        <div className="relative flex flex-col md:mt-0 mt-3 w-full lg:col-span-5 overflow-hidden">
          <Link href={'/user'} className='text-gray-400 w-fit hover:text-gray-600 transition-all text-sm font-medium mb-5 flex items-center gap-1'>
            <ArrowLeft size={15} /> Back to Dashboard
          </Link>

          <div className="relative bg-white shadow-sm border border-gray-200 md:p-6 p-3 pt-1">
            {/* Progress bar using activeSectionIndex */}
            <hr className='absolute top-0 left-0 right-0 border-3 border-gray-200' />
            <hr className='absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-green-300 via-cyan-300 to-pink-300 border-none transition-all duration-1000' style={{ width: `${activeSectionIndex * 100 / (sections.length - 1)}%` }} />

            {/* Section Navigation */}
            <div className="flex justify-between mt-2 items-center mb-6 border-b border-gray-300 py-2">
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
                    <button onClick={() => setActiveSectionIndex((prevIndex) => Math.max(prevIndex - 1, 0))} className='flex items-center gap-1 md:px-3 px-1 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-all' disabled={activeSectionIndex === 0}>
                      <ChevronLeft size={15} /> Previous
                    </button>
                  )
                }

                <button onClick={() => setActiveSectionIndex((prevIndex) => Math.min(prevIndex + 1, sections.length - 1))} className={`flex items-center gap-1 md:px-3 px-1 py-2 rounded-lg text-sm font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-all ${activeSectionIndex === sections.length - 1 && 'opacity-50'}`} disabled={activeSectionIndex === sections.length - 1}>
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
              <button
                disabled={saveLoading || !detectIsChanges}
                onClick={() => toast.promise(saveResume, { loading: 'Saving...' })}
                className="flex disabled:opacity-50 disabled:hover:scale-100 disabled:cursor-not-allowed items-center gap-2 bg-linear-to-br from-green-500 to-green-700 ring-green-300 hover:scale-105 text-green-100 ring hover:ring-green-400 transition-all rounded-md px-6 py-2 mt-6 text-sm"
              >
                {saveLoading && <LoaderCircle className='animate-spin text-gray-300' />}
                {saveLoading ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>

        {/* Right Panel - Preview */}
        <div className="lg:col-span-7 w-full md:-mt-3 flex flex-col gap-3 md:gap-0">
          <div className="flex items-center justify-end py-2.5 gap-2">
            {(resumeData?.isPaid && resumeData?.downloadEnabled) &&
              <button onClick={handleShare} className="flex items-center py-2 px-4 gap-2 text-xs bg-linear-to-br from-teal-100 to-teal-200 text-teal-600 rounded-lg ring-teal-300 hover:ring transition-colors">
                <Share2Icon className='size-4' /> Share
              </button>
            }

            <button onClick={changeResumeVisibility} className="flex items-center py-2 px-4 gap-2 text-xs bg-linear-to-br from-purple-100 to-purple-200 text-teal-600 rounded-lg ring-purple-300 hover:ring transition-colors">
              {
                resumeData?.public ?
                  <EyeIcon className='size-4' />
                  :
                  <EyeOff className='size-4' />
              }
              {resumeData.public ? 'Public' : 'Private'}
            </button>

            {
              (resumeData?.isPaid && resumeData?.downloadEnabled) ?
                <div className="flex items-center gap-2">
                  <button onClick={downloadResumePdf} className="flex items-center py-2 px-4 gap-2 text-xs bg-linear-to-br from-green-100 to-green-200 text-teal-600 rounded-lg ring-green-300 hover:ring transition-colors">
                    <DownloadIcon className='size-4' /> 
                      <p className='md:block hidden'>Download</p> Pdf
                  </button>

                  <button onClick={downloadResumeImage} className="flex items-center py-2 px-4 gap-2 text-xs bg-linear-to-br from-green-100 to-green-200 text-teal-600 rounded-lg ring-green-300 hover:ring transition-colors">
                    <DownloadIcon className='size-4' /> 
                    <p className='md:block hidden'>Download</p> Image
                  </button>
                </div>
                :
                <button onClick={paymentButton} className="flex items-center py-2 px-4 gap-2 text-xs bg-linear-to-br from-green-100 to-green-200 text-teal-600 rounded-lg ring-green-300 hover:ring transition-colors">
                  <IndianRupee className='size-4' /> Pay 29 /-
                </button>
            }
          </div>

          <div className="relative overflow-hidden">
            <ResumePreview data={resumeData} template={resumeData.template} accentColor={resumeData.accent_color} />

            {
              !(resumeData?.isPaid && resumeData?.downloadEnabled) &&
              <div className="h-250 absolute z-0 top-0 left-0 m-10 text-3xl w-full grid grid-cols-2">
                {
                  Array(8).fill(0).map((_, i) => (
                    <p key={i} className="-rotate-45 text-center whitespace-nowrap text-slate-300/30 select-none ml-20">Run CV</p>
                  ))
                }
              </div>
            }
          </div>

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