"use client"

import React, { useEffect, useState } from 'react'
import useUserStore from '../store/useUserStore'
import { Edit2, Plus, Trash2, UserPen } from 'lucide-react';
import useResumeStore from '../store/useResumeStore';
import { Form, Input, Modal, Popconfirm } from 'antd';
import { ResumeColors } from '@/public/assests';
import { useRouter } from 'next/navigation';
import axiosInstance from '../axiosInstance';
import toast from 'react-hot-toast';
import Loading from '../Loading';

const userDashboard = () => {

  const { allResumes, loadingResume, user } = useUserStore();
  const { createResume, deleteResume } = useResumeStore();

  const [resumes, setResumes] = useState([]);
  const [form] = Form.useForm();
  const [editResumeId, setEditResumeId] = useState('')
  const [title, setTitle] = useState('')
  const [editResume, setEditResume] = useState(false)
  const [editResumeLoading, setEditResumeLoading] = useState(false)
  const [updateUi, setUpdateUi] = useState(false)
  const router = useRouter();

  const [showCreateResume, setShowCreateResume] = useState(false);

  useEffect(() => {
    const gettingResumes = async () => {
      const res = await allResumes();
      if (res?.success) {
        setResumes(res.resumes);
      }
    }
    gettingResumes();
  }, [updateUi])

  const handalCancel = () => {
    setShowCreateResume(false);
    setEditResume(false);
    setEditResumeId('');
    setTitle('');
    form.resetFields();
  }

  // Create resume 
  const submitResumeForm = async (value) => {
    if (value.title) {
      const res = await createResume(value.title);
      if (res && res.resumeId) {
        router.push(`/user/builder/${res.resumeId}`);
      }
    }
    handalCancel();
  }

  // Edit resume 
  const editTitle = async (value) => {
    try {
      setEditResumeLoading(true);
      if (editResumeId) {
        const { data } = await axiosInstance.put('/resume/update', {
          resumeId: editResumeId,
          resumeData: {
            title: value?.title
          }
        });

        if (data?.success) {
          toast.success(data.message);
        }
      }
      handalCancel();
      setUpdateUi(!updateUi);

    } catch (error) {
      const msg = error.response?.data?.message || "Something went wrong";
      toast.error(msg);
    }
    finally {
      setEditResumeLoading(false);
    }
  }

  useEffect(() => {
    if (editResume) {
      form.setFieldsValue({
        title,
      });
    }
  }, [editResume, title]);

  // Delete resume 
  const confirmDeleteResume = async (resumeId) => {
    if (resumeId) {
      const res = await deleteResume(resumeId);
      if (res?.success) {
        setUpdateUi(!updateUi);
      }
    }
  }

  return (
    <div className="flex flex-col min-h-screen pb-20">
      {
        resumes.length === 0 &&
        <div className="mt-20 flex items-center justify-center flex-col">
          <h1 className='text-2xl text-center text-slate-700 font-semibold'>RunCV - Professional Resume Builder</h1>
          <p className='text-center text-sm mt-2 text-slate-600'>Create modern, ATS-friendly resumes with RunCV. Build, customize, and download professional resumes in minutes.</p>
          <button onClick={() => setShowCreateResume(true)} className="flex items-center gap-2 mt-5 border border-slate-300 px-5 py-2 cursor-pointer rounded-lg hover:border-slate-400 hover:bg-slate-100">
            <Plus /> Create resume
          </button>
        </div>
      }

      <div className="">
        <div className="flex flex-col md:px-5">

          {
            resumes?.length > 0 &&
            <div className="flex items-center justify-between md:px-5 pb-3 rounded-md md:shadow-md p-2">
              <div className="flex flex-col">
                <h1 className='text-slate-700 text-lg font-semibold'>All Resumes</h1>
                <p className='text-green-600 text-sm font-medium'>Total Resumes - {resumes?.length || ''}</p>
              </div>

              <button onClick={() => setShowCreateResume(true)} className="flex items-center gap-1 border border-slate-300 px-3 py-1.5 cursor-pointer rounded-lg hover:border-r-4 transition-all hover:shadow hover:bg-green-50 shadow-black/20">
                <Plus className='size-4' /> Create New
              </button>
            </div>
          }

          <div className="md:gap-5 mt-5 md:mt-8 gap-3 grid lg:grid-cols-4 md:grid-cols-3 grid-cols-2">
            {
              resumes?.map((resume, index) => {
                const baseColor = ResumeColors[index % ResumeColors.length];

                return (
                  <div
                    onClick={() => router.push((resume.public && user?._id !== resume.userId) ? `/user/publicResumeView/${resume._id}` : `/user/builder/${resume._id}`)}
                    key={resume._id}
                    style={{ background: `linear-gradient(135deg, ${baseColor}20, ${baseColor}30)`, borderColor: baseColor + '40' }}
                    className="group relative border hover:drop-shadow-xl font-medium cursor-pointer hover:scale-105 transition-all duration-300 flex flex-col items-center px-5 md:py-10 py-7 bg-white rounded-lg"
                  >
                    <div onClick={(e) => e.stopPropagation()} hidden={user._id !== resume.userId} className="lg:opacity-0 lg:group-hover:opacity-100 space-x-4 lg:fixed absolute top-3 right-3 transition-all duration-200 ">
                      <Popconfirm
                        placement='top'
                        getPopupContainer={(trigger) => trigger.parentElement}
                        icon={null}
                        onConfirm={() => confirmDeleteResume(resume._id)}
                        title="Are you sure, you want to delete this resume?"
                      >
                        <button>
                          <Trash2 size={15} className='lg:text-gray-700 text-gray-700 cursor-pointer' />
                        </button>
                      </Popconfirm>

                      <button onClick={() => { setEditResume(true); setTitle(resume.title || "Untitled resume"); setEditResumeId(resume._id) }}>
                        <Edit2 size={15} className='lg:text-gray-700 text-gray-700 cursor-pointer' />
                      </button>
                    </div>

                    <div style={{ transition: '.2s' }} className="flex flex-col md:mt-0 mt-3 items-center">
                      <UserPen size={20} className='text-gray-800 hidden md:block' />
                    </div>
                    <div className="flex flex-col">
                      <h1 className='text-gray-800 text-lg text-center md:whitespace-nowrap capitalize'>
                        {resume?.title === "" ? 'Untitled resume' : resume?.title}
                      </h1>
                      <p className='text-xs text-gray-500 whitespace-nowrap mt-2'>Updated on 9 Jan 2026</p>
                    </div>


                    <p className='absolute bottom-2 right-3 md:opacity-0 md:group-hover:opacity-100 transition-all text-xs md:text-gray-800 text-gray-500'>{resume.public ? 'Public' : 'Private'}</p>

                  </div>
                )
              })
            }
          </div>
        </div>
      </div>
      {
        loadingResume &&
        <Loading title='Fetching resume...' />
      }

       {/* Create resume modal  */}
        <Modal
          okButtonProps={{ size: "large" }}
          cancelButtonProps={{ size: "large" }}
          open={showCreateResume}
          okText="Create Resume"
          onCancel={handalCancel}
          onOk={() => form.submit()}
          centered
        >
          <h1 className='font-medium text-gray-600 mb-5'>Create a Resume</h1>
          <Form onFinish={submitResumeForm} layout='vertical' form={form} className="flex flex-col gap-5 pb-3">
            <Form.Item name='title' label="Title" rules={[{ required: true }]}>
              <Input autoFocus size='large' placeholder='Enter resume title...' className='capitalize!' />
            </Form.Item>
          </Form>
        </Modal>

        {/* Edit resume modal  */}
        <Modal
          open={editResume}
          okText="Update"
          onCancel={handalCancel}
          onOk={() => form.submit()}
          centered
          confirmLoading={editResumeLoading}
          okButtonProps={{
            size: "large",
            disabled: editResumeLoading,
          }}
          cancelButtonProps={{
            size: "large",
            disabled: editResumeLoading,
          }}
        >
          <h1 className='font-medium text-gray-600 mb-5'>Edit Resume Title</h1>
          <Form onFinish={editTitle} layout='vertical' form={form} className="flex flex-col gap-5 pb-3">
            <Form.Item name='title' label="Title" rules={[{ required: true }]}>
              <Input autoFocus size='large' placeholder='Enter resume title...' className='capitalize!' />
            </Form.Item>
          </Form>
        </Modal>
    </div>
  )
}

export default userDashboard