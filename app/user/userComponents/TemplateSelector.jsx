import { templates } from '@/public/assests'
import { Check, Layout } from 'lucide-react'
import React, { useEffect, useRef, useState } from 'react'

const TemplateSelector = ({ selectedTemplate, onChange }) => {
    const [isOpen, setIsOpen] = useState(false)
    const templateDiv = useRef()

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (templateDiv.current && !templateDiv.current.contains(e.target)) {
                setIsOpen(false)
            }
        }

        document.addEventListener("mousedown", handleClickOutside)
        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
        }
    }, [])

    return (
        <div className="relative">
            <button onClick={() => setIsOpen(!isOpen)} className="flex items-center cursor-pointer whitespace-nowrap gap-1 text-sm text-blue-600 bg-linear-to-br from-blue-50 to-blue-100 ring-blue-300 hover:ring transition-all px-3 py-2 rounded-lg">
                <Layout className='size-4' />
                <span className='capitalize font-semibold max-sm:hidden'>{selectedTemplate}</span>
            </button>
            {
                isOpen && (
                    <div ref={templateDiv} className="absolute top-full w-xs p-5 mt-2 space-y-3 z-10 bg-slate-50 h-[75vh] overflow-y-auto rounded-md border border-gray-200 shadow-lg shadow-black/30 transition-all">
                        {
                            templates.map((template) => (
                                <div key={template.id} onClick={() => { onChange(template.id); setIsOpen(false) }} className={`relative p-3 border cursor-pointer transition-all rounded-lg ${selectedTemplate === template.id ? 'border-blue-400 bg-blue-50' : 'border-gray-300 hover:border-gray-500 bg-white hover:bg-blue-50'}`}>
                                    {
                                        selectedTemplate === template.id && (
                                            <div className="absolute top-2 right-2">
                                                <div className="size-5 bg-blue-400 rounded-full flex items-center justify-center">
                                                    <Check className='w-3 h-3 text-white' />
                                                </div>
                                            </div>
                                        )
                                    }

                                    <div className="space-y-1">
                                        <h4 className='font-medium text-gray-800'>{template.name}</h4>
                                        <p className="mt-2 rounded text-xs text-gray-500 italic">{template.preview}</p>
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

export default TemplateSelector