import { useResume } from "../../../../context/ResumeContext";

import {
  HiSparkles,
  HiMiniSparkles,
} from "react-icons/hi2";

import { PiCrownSimpleFill } from "react-icons/pi";

const SummaryForm = () => {
  const {
    resumeData,
    setResumeData,
  } = useResume();

  const handleChange = (e) => {
    setResumeData((prev) => ({
      ...prev,

      summary: e.target.value,
    }));
  };

  return (
    <div>
      
      {/* HEADER */}

      <div>
        
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-[10px] font-medium text-indigo-700">
          
          <HiMiniSparkles className="text-xs" />

          AI Powered
        </div>

        <h2 className="mt-3 text-lg font-semibold tracking-tight text-slate-900 md:text-xl">
          Professional Summary
        </h2>

        <p className="mt-1.5 text-xs leading-5 text-slate-500">
          Write a concise ATS-friendly summary
          highlighting your strengths and
          experience.
        </p>
      </div>

      {/* FORM */}

      <div className="mt-6">
        
        {/* TOP BAR */}

        <div className="mb-2.5 flex items-center justify-between">
          
          <label className="text-xs font-medium text-slate-700">
            Summary
          </label>

          <div className="flex items-center gap-2">
            
            {/* AI ENHANCE */}

            <div className="relative">
              
              {/* CROWN */}

              <div className="absolute -top-2 -right-1 z-10">
                
                <div className="flex h-4 w-4 items-center justify-center rounded-full bg-amber-400 text-white shadow-sm">
                  
                  <PiCrownSimpleFill className="text-[10px]" />
                </div>
              </div>

              {/* BUTTON */}

              <button
                className="
                  inline-flex items-center gap-1.5
                  rounded-full border border-indigo-200
                  bg-indigo-50 px-3 py-1.5
                  text-[11px] font-medium text-indigo-700
                  transition-all duration-300
                  hover:border-indigo-300
                  hover:bg-indigo-100
                "
              >
                <HiSparkles className="text-xs" />

                AI Enhance
              </button>
            </div>

            {/* COUNT */}

            <p className="text-[11px] font-medium text-slate-400">
              {resumeData.summary.length}/500
            </p>
          </div>
        </div>

        {/* TEXTAREA */}

        <textarea
          value={resumeData.summary}
          onChange={handleChange}
          rows={9}
          maxLength={500}
          placeholder="Results-driven software engineer with experience building scalable applications and modern user experiences..."
          className="
            w-full resize-none rounded-2xl
            border border-slate-200
            bg-white px-4 py-3.5
            text-[13px] leading-6 text-slate-700
            shadow-sm outline-none
            transition-all duration-300
            placeholder:text-slate-400
            focus:border-indigo-500
            focus:ring-4 focus:ring-indigo-100
          "
        />

        {/* HELP SECTION */}

        <div className="mt-4 rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white px-4 py-4">
          
          <h4 className="text-xs font-semibold text-slate-800">
            Tips for a stronger summary
          </h4>

          <ul className="mt-2.5 space-y-1.5 text-[11px] leading-5 text-slate-500">
            
            <li>
              • Highlight measurable achievements
            </li>

            <li>
              • Mention relevant tools & expertise
            </li>

            <li>
              • Keep it concise and ATS-friendly
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SummaryForm;