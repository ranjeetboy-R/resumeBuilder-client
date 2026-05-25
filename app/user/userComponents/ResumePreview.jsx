import React from 'react'
import ModernTemplate from './templates/ModernTemplate';
import MinimalTemplate from './templates/MinimalTemplate';
import MinimalImageTemplate from './templates/MinimalImageTemplate';
import ClassicTemplate from './templates/ClassicTemplate';
import Template1 from './templates/template1';
import Template2 from './templates/template2';
import Template3 from './templates/template3';
import Template4 from './templates/template4';

const ResumePreview = ({ data, template, accentColor, classes = "" }) => {

  const renderTemplate = () => {
    switch (template) {
      case "modern":
        return <ModernTemplate data={data} accentColor={accentColor} />
      case "minimal":
        return <MinimalTemplate data={data} accentColor={accentColor} />
      case "minimal-image":
        return <MinimalImageTemplate data={data} accentColor={accentColor} />
      case "template1":
        return <Template1 data={data} accentColor={accentColor} />
      case "template2":
        return <Template2 data={data} accentColor={accentColor} />
      case "template3":
        return <Template3 data={data} accentColor={accentColor} />
      case "template4":
        return <Template4 data={data} accentColor={accentColor} />

      default:
        return <ClassicTemplate data={data} accentColor={accentColor} />
    }
  }

  return (
    <div className="w-full bg-gray-100">
      <div id='resume-preview' className={"border border-gray-200 print:shadow-none print:border-none" + classes}>
        {renderTemplate()}
      </div>
    </div>
  )
}

export default ResumePreview