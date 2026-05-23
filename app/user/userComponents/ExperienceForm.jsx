import { Briefcase, Grid2X2Plus, Trash2 } from 'lucide-react'
import React from 'react'

const ExperienceForm = ({ data, onChange }) => {

    const addExperience = () => {
        const newExperience = {
            company: "",
            position: "",
            start_date: "",
            end_date: "",
            description: "",
            is_current: false
        };
        onChange([...data, newExperience])
    }

    const removeExperience = (index) => {
        const updated = data.filter((_, i) => i !== index)
        onChange(updated)
    }

    const updateExperience = (index, field, value) => {
        const updated = [...data]
        updated[index] = { ...updated[index], [field]: value }
        onChange(updated)
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="">
                    <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-900'>Professional Experience</h3>
                    <p className='text-sm text-gray-500'>Add your job experience</p>
                </div>
                <button onClick={addExperience} className="flex items-center cursor-pointer whitespace-nowrap gap-2 px-3 py-1 text-sm bg-cyan-100 text-cyan-700 rounded-lg hover:bg-cyan-200 transition-colors">
                    <Grid2X2Plus className='size-4' />
                    Add Experience
                </button>
            </div>

            {
                data.length === 0 ?
                    (
                        <div className="text-center py-8 text-gray-500">
                            <Briefcase className='w-12 h-12 mx-auto mb-3 text-gray-300' />
                            <p>No work experience added yet.</p>
                            <p className='text-sm text-gray-600'>Click "Add Experience" to get started.</p>
                        </div>
                    ) :
                    (
                        <div className="space-y-4">
                            {
                                data.map((experience, index) => (
                                    <div className="p-4 border border-gray-200 rounded-lg space-y-3" key={index}>
                                        <div className="flex justify-between items-start">
                                            <h4>Experience #{index + 1}</h4>
                                            <button onClick={() => removeExperience(index)} className="text-red-500 hover:text-red-700 transition-colors">
                                                <Trash2 className='size-4' />
                                            </button>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-3">

                                            <input type="text" value={experience.company || ""} onChange={(e) => updateExperience(index, "company", e.target.value)} placeholder='Company Name' className="px-3 py-2 text-sm border border-slate-300 hover:border-slate-500 transition-all rounded-lg" />

                                            <input type="text" value={experience.position || ""} onChange={(e) => updateExperience(index, "position", e.target.value)} placeholder='Job Title' className="px-3 py-2 text-sm border border-slate-300 hover:border-slate-500 transition-all rounded-lg" />

                                            <input 
                                            type="month" 
                                            value={experience.start_date || ""} 
                                            onChange={(e) => updateExperience(index, "start_date", e.target.value)} 
                                            onClick={(e) => e.target.showPicker()}
                                            className="px-3 py-2 text-sm border border-slate-300 hover:border-slate-500 transition-all cursor-pointer rounded-lg" />

                                            <input 
                                            type="month" 
                                            value={experience.end_date || ""} 
                                            onChange={(e) => updateExperience(index, "end_date", e.target.value)} 
                                            onClick={(e) => e.target.showPicker()}disabled={experience.is_current} className="px-3 py-2 text-sm border border-slate-300 hover:border-slate-500 transition-all cursor-pointer rounded-lg disabled:bg-gray-100" />

                                        </div>

                                        <label className="space-x-1 cursor-pointer">
                                            <input type="checkbox" checked={experience.is_current || false} onChange={(e) => { updateExperience(index, "is_current", e.target.checked ? true : false) }} className="rounded border-gray-300 border text-teal-600 transition-all duration-200 ring-teal-50 focus:ring" />
                                            <span className="text-sm text-gray-700">Currently  working here</span>
                                        </label>

                                        <div className="space-y-2 mt-2">
                                            <label className="text-sm font-medium text-gray-700">Job Description</label>
                                            <textarea value={experience.description || ""} onChange={(e) => updateExperience(index, "description", e.target.value)} rows={4} className="w-full border border-gray-300 hover:border-teal-600 outline-none transition-all text-sm px-3 py-2 rounded-lg resize-none" placeholder='Describe your key responsibilities and achievements...'></textarea>
                                        </div>
                                    </div>
                                ))
                            }
                        </div>
                    )
            }
        </div>
    )
}

export default ExperienceForm