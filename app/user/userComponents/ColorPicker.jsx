import { colors } from '@/public/assests';
import { Check, Palette } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react'

const ColorPicker = ({ selectedColor, onChange }) => {
    const [isOpen, setIsOpen] = useState(false)
    const colorDiv = useRef()

    const colorName = colors.filter(color => color.value === selectedColor)[0].name;
    

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (colorDiv.current && !colorDiv.current.contains(e.target)) {
                setIsOpen(false)
            }
        }

        document.addEventListener("mousedown", handleClickOutside)
        return () => {
            document.removeEventListener("mousedown", handleClickOutside)
        }
    }, [])

    return (
        <div className="relative w-full h-full">
            <button 
            onClick={() => setIsOpen(!isOpen)} 
            style={{background: `${selectedColor}3A`}}
            className="flex items-center gap-1 text-sm text-blue-600 ring-purple-300 hover:ring transition-all px-3 py-2 rounded-lg"
            >
                <Palette size={16} />
                <span className='capitalize font-semibold max-sm:hidden'>{colorName}</span>
            </button>
            {
                isOpen && (
                    <div ref={colorDiv} className="grid grid-cols-4 h-[75vh] overflow-y-auto w-80 gap-2 absolute top-full left-0 right-0 p-3 mt-2 z-10 bg-white rounded-md border border-gray-200 shadow-md">
                        {
                            colors.map((color, index) => (
                                <div key={index} className="relative group flex flex-col items-center">
                                    <div onClick={() => onChange(color.value)} className="w-12 h-12 cursor-pointer flex items-center justify-center rounded-full border-2 border-transparent group-hover:border-black/25 transition-colors" style={{ backgroundColor: color.value }}>
                                        {
                                            selectedColor === color.value && (
                                                <div className="flex items-center justify-center">
                                                    <Check className='size-5 text-white' />
                                                </div>
                                            )
                                        }
                                    </div>
                                    <p className='text-xs mt-1 group-hover:text-black font-medium transition-colors text-gray-600'>{color.name}</p>
                                </div>
                            ))
                        }
                    </div>
                )
            }
        </div>
    )
}

export default ColorPicker