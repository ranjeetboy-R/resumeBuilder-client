import { BrushCleaning, Grid2X2Plus, Trash2 } from 'lucide-react';
import React from 'react'

const ProjectForm = ({ data, onChange }) => {

    const addProject = () => {
        const newProject = {
            name: "",
            type: "",
            description: ""
        };
        onChange([...data, newProject])
    }

    const removeProject = (index) => {
        const updated = data.filter((_, i) => i !== index)
        onChange(updated)
    }

    const updateProject = (index, field, value) => {
        const updated = [...data]
        updated[index] = { ...updated[index], [field]: value }
        onChange(updated)
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-900'>Projects</h3>
                    <p className='text-sm text-gray-500'>Add your projects</p>
                </div>
                <button onClick={addProject} className="flex items-center gap-2 px-3 py-1 text-sm bg-cyan-100 text-cyan-700 rounded-lg hover:bg-cyan-200 transition-colors">
                    <Grid2X2Plus className='size-4' />
                    Add Project
                </button>
            </div>

            {
                data.length === 0 ?
                    (
                        <div className="text-center py-8 text-gray-500">
                            <BrushCleaning className='w-12 h-12 mx-auto mb-3 text-gray-300' />
                            <p>No project added yet.</p>
                            <p className='text-sm text-gray-600'>Click "Add project" to get started.</p>
                        </div>
                    ) :
                    (
                        <div className="space-y-4 mt-5">
                            {
                                data.map((project, index) => (
                                    <div className="p-4 border border-gray-200 rounded-lg space-y-3" key={index}>
                                        <div className="flex justify-between items-start">
                                            <h4>Project #{index + 1}</h4>
                                            <button onClick={() => removeProject(index)} className="text-red-500 hover:text-red-700 transition-colors">
                                                <Trash2 className='size-4' />
                                            </button>
                                        </div>

                                        <div className="grid gap-3">
                                            <input type="text" value={project.name || ""} onChange={(e) => updateProject(index, "name", e.target.value)} placeholder='Project title...' className="px-3 py-2 border border-slate-300 hover:border-slate-500 transition-all text-sm rounded-lg" />
                                            <input type="text" value={project.type || ""} onChange={(e) => updateProject(index, "type", e.target.value)} placeholder="Project type" className="px-3 py-2 border border-slate-300 hover:border-slate-500 transition-all text-sm rounded-lg" />
                                            <textarea rows={4} value={project.description || ""} onChange={(e) => updateProject(index, "description", e.target.value)} placeholder="Describe your project..." className="w-full resize-none px-3 py-2 border border-slate-300 hover:border-slate-500 transition-all text-sm rounded-lg" />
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

export default ProjectForm