import React from 'react'

const ProfessionalSummaryForm = ({data, onChange, setResumeData}) => {
  return (
    <div className="space-y-4">
            <div className="">
                <h3 className='flex items-center gap-2 text-lg font-semibold text-gray-900'>Professional Summary</h3>
                <p className='text-sm text-gray-500'>Add summary for your resume here</p>
            </div>
        <div className="mt-6">
            <textarea
                value={data || ""}
                onChange={(e)=>onChange(e.target.value)}
                rows={7}
                className='w-full p-3 px-4 mt-2 border text-sm border-gray-300 rounded-lg hover:ring hover:ring-teal-600 hover:border-teal-500 outline-none duration-300 transition-colors resize-none'
                placeholder='Write a compelling professional summary that highlights your key strengths and carrer objectives...'
            />
            <p className='text-xs text-gray-500 max-w-4/5 mx-auto text-center'>Tip: Keep it concise (3-4 sentences) and focus on your most relevant achievements and skills.</p>
        </div>
    </div>
  )
}

export default ProfessionalSummaryForm