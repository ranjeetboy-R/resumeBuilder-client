import { BriefcaseBusiness, Globe, Mail, MapPin, Phone, User } from 'lucide-react'
import React from 'react'
import { RiLinkedinLine } from 'react-icons/ri'

const PersonalInfoForm = ({ data, onChange, removeBackground, setRemoveBackground }) => {

    const handleChange = (field, value) => {
        onChange({ ...data, [field]: value })
    }

    const fields = [
        { key: "full_name", label: "Full Name", icon: User, type: "text", required: true },
        { key: "email", label: "Email", icon: Mail, type: "email", required: true },
        { key: "phone", label: "Phone Number", icon: Phone, type: "tel" },
        { key: "location", label: "Location", icon: MapPin, type: "text" },
        { key: "profession", label: "Profession", icon: BriefcaseBusiness, type: "text" },
        { key: "linkedin", label: "Linkedin", icon: RiLinkedinLine, type: "url" },
        { key: "website", label: "Website", icon: Globe, type: "url" },
    ]

    return (
        <div className="">
            <h3 className='text-lg font-medium text-gray-800'>Personal Information</h3>
            <p className='text-sm text-gray-600'>Get Started with the personal information</p>
            <div className="flex items-center gap-2">
                <label>
                    {data.image ?
                        (
                            <img
                                alt='user-image'
                                src={typeof data?.image === 'string' ? data?.image : URL.createObjectURL(data?.image)}
                                className='w-16 h-16 cursor-pointer rounded-full object-cover mt-5 ring ring-slate-300 hover:opacity-70 transition-all duration-300'
                            />
                        ) :
                        (
                            <div className="inline-flex items-center gap-2 mt-5 text-slate-600 hover:text-slate-800 cursor-pointer">
                                <User className='size-10 p-2.5 border border-gray-400 rounded-full' />
                                Upload user image
                            </div>
                        )
                    }

                    <input type="file" accept='image/jpeg, image/png' className="hidden cursor-pointer" onChange={(e) => handleChange("image", e.target.files[0])} />
                </label>
                {
                    typeof data.image === 'object' && (
                        <div className="flex flex-col gap-1 pl-4 text-sm">
                            <p>Remove Background</p>
                            <label className='relative inline-flex items-center cursor-pointer text-gray-900 gap-3'>
                                <input type="checkbox" className="sr-only peer" onChange={() => setRemoveBackground(prev => !prev)} checked={removeBackground} />
                                <div className="w-9 h-5 bg-slate-300 rounded-full peer peer-checked:bg-green-600 transition-colors duration-200"></div>
                                <span className='dot absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition-transform duration-200 ease-in-out peer-checked:translate-x-4'></span>
                            </label>
                        </div>
                    )
                }
            </div>
            {
                fields.map((field, index) => (
                    <div key={field.key} className="space-y-1 mt-5">
                        <label className='flex items-center gap-1 text-sm font-medium text-gray-500'>
                            <field.icon className='size-4 text-gray-500' />
                            {field.label}
                            {field.required && <span className='text-red-500'>*</span>}
                        </label>
                        <input
                            type={field.type}
                            value={data[field.key] || ""}
                            onChange={(e) => handleChange(field.key, e.target.value)}
                            placeholder={`Enter your ${field.label.toLowerCase()}`}
                            required={field.required}
                            className={`mt-1 w-full px-3 ${[0, 3, 4].includes(index) && 'capitalize'} py-2 border border-gray-300 rounded-lg hover:border-teal-500 focus:border-teal-500 transition-colors text-sm`}
                        />
                    </div>
                ))
            }
        </div>
    )
}

export default PersonalInfoForm