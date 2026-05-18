import { useState } from "react";

import { useResume } from "../../../../context/ResumeContext";

import {
  HiCheckCircle,
  HiExclamationTriangle,
  HiSparkles,
  HiGlobeAlt,
  HiArrowUpTray,
} from "react-icons/hi2";

import { PiCrownSimpleFill } from "react-icons/pi";

const ReviewForm = () => {
  const { resumeData } = useResume();

  const [isResumeSaved, setIsResumeSaved] = useState(false);
  /* TOGGLES */

  const [isPublic, setIsPublic] = useState(false);

  const [uploadCommunity, setUploadCommunity] = useState(false);

  /* CHECKLIST */

  const checklist = [
    {
      title: "Personal Details",

      completed: resumeData.personal.fullName && resumeData.personal.email,
    },

    {
      title: "Professional Summary",

      completed: resumeData.summary.length > 20,
    },

    {
      title: "Work Experience",

      completed: resumeData.experience.length > 0,
    },

    {
      title: "Education",

      completed: resumeData.education.length > 0,
    },

    {
      title: "Skills",

      completed:
        resumeData.skills.simple.length > 0 ||
        resumeData.skills.categorized.length > 0,
    },
  ];

  /* MISSING */

  const missingSections = checklist.filter((item) => !item.completed);

  /* OPTIMIZATION */

  const optimizationTips = [
    "Add measurable achievements in experience.",

    "Include role-specific ATS keywords.",

    "Keep your summary concise and impactful.",

    "Add LinkedIn or portfolio links.",
  ];

  return (
    <div>
      {/* HEADER */}

      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        {/* LEFT */}

        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-[10px] font-medium text-indigo-700">
            <HiSparkles className="text-xs" />
            Final Optimization
          </div>

          <h2 className="mt-3 text-lg font-semibold tracking-tight text-slate-900 md:text-xl">
            Review & Optimize
          </h2>

          <p className="mt-1.5 text-xs leading-5 text-slate-500">
            Optimize your resume before saving or sharing publicly.
          </p>
        </div>

        {/* AI ENHANCE */}

        <div className="relative">
          {/* PREMIUM TAG */}

          <div className="absolute -top-2 left-3 z-10 flex items-center gap-1 rounded-full border border-amber-200 bg-white px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-amber-700 shadow-sm">
            <PiCrownSimpleFill className="text-[10px]" />
            Premium
          </div>

          {/* BUTTON */}

          <button
            className="
              group relative overflow-hidden
              rounded-2xl border border-indigo-200
              bg-white px-5 py-3
              shadow-sm transition-all duration-300
              hover:border-indigo-300
              hover:shadow-md hover:shadow-indigo-100
            "
          >
            {/* BG */}

            <div className="absolute inset-0 bg-gradient-to-r from-indigo-50 via-violet-50 to-fuchsia-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            {/* CONTENT */}

            <div className="relative flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 text-white shadow-md shadow-indigo-200">
                <HiSparkles className="text-lg" />
              </div>

              <div className="text-left">
                <p className="text-sm font-semibold text-slate-900">
                  AI Enhance
                </p>

                <p className="mt-0.5 text-[11px] text-slate-500">
                  Optimize ATS & wording
                </p>
              </div>
            </div>
          </button>
        </div>
      </div>

      {/* CHECKLIST */}

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-800">
            Resume Checklist
          </h3>

          <p className="text-[11px] text-slate-400">
            {checklist.filter((item) => item.completed).length}/
            {checklist.length} completed
          </p>
        </div>

        <div className="mt-4 space-y-3">
          {checklist.map((item) => (
            <div
              key={item.title}
              className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5"
            >
              <p className="text-xs font-medium text-slate-700">{item.title}</p>

              {item.completed ? (
                <div className="flex items-center gap-1 text-emerald-600">
                  <HiCheckCircle className="text-sm" />
                </div>
              ) : (
                <div className="flex items-center gap-1 text-amber-500">
                  <HiExclamationTriangle className="text-sm" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* MISSING */}

      <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-4">
        <h3 className="text-sm font-semibold text-amber-900">
          Missing Sections
        </h3>

        {missingSections.length === 0 ? (
          <p className="mt-2 text-[11px] text-emerald-600">
            Your resume looks complete.
          </p>
        ) : (
          <div className="mt-3 flex flex-wrap gap-2">
            {missingSections.map((item) => (
              <div
                key={item.title}
                className="rounded-full border border-amber-200 bg-white px-3 py-1 text-[11px] font-medium text-amber-700"
              >
                {item.title}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* OPTIMIZATION */}

      <div className="mt-5 rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white px-4 py-4">
        <h3 className="text-sm font-semibold text-slate-800">
          Optimization Tips
        </h3>

        <div className="mt-3 space-y-2">
          {optimizationTips.map((tip) => (
            <div
              key={tip}
              className="flex items-start gap-2 rounded-xl bg-white px-3 py-2"
            >
              <HiSparkles className="mt-0.5 text-sm text-indigo-500" />

              <p className="text-[11px] leading-5 text-slate-600">{tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* COMMUNITY */}

      <div className="mt-5 flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
        {/* LEFT */}

        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <HiArrowUpTray className="text-base" />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-800">
              Upload to Community
            </h3>

            <p className="mt-1 text-[11px] leading-5 text-slate-500">
              Share your resume with the public community gallery.
            </p>
          </div>
        </div>

        {/* TOGGLE */}

        <button
          onClick={() => setUploadCommunity((prev) => !prev)}
          className={`
            relative flex h-6 w-11 items-center rounded-full transition-all duration-300
            
            ${uploadCommunity ? "bg-indigo-600" : "bg-slate-300"}
          `}
        >
          <div
            className={`
              h-5 w-5 rounded-full bg-white shadow-md transition-all duration-300
              
              ${uploadCommunity ? "translate-x-5" : "translate-x-0.5"}
            `}
          />
        </button>
      </div>

      {/* PUBLIC LINK */}

      <div className="mt-5 flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
        {/* LEFT */}

        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <HiGlobeAlt className="text-base" />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-800">
              Public Resume Link
            </h3>

            <p className="mt-1 text-[11px] leading-5 text-slate-500">
              Allow public access through a sharable resume URL.
            </p>
          </div>
        </div>

        {/* TOGGLE */}

        <button
          onClick={() => setIsPublic((prev) => !prev)}
          className={`
            relative flex h-6 w-11 items-center rounded-full transition-all duration-300
            
            ${isPublic ? "bg-indigo-600" : "bg-slate-300"}
          `}
        >
          <div
            className={`
              h-5 w-5 rounded-full bg-white shadow-md transition-all duration-300
              
              ${isPublic ? "translate-x-5" : "translate-x-0.5"}
            `}
          />
        </button>
      </div>

      {/* SAVE BUTTON + WARNING */}

      <div className="mt-6">
        {/* BUTTON */}

        <div className="flex justify-end">
          <button
            className="
        inline-flex items-center gap-2
        rounded-xl
        bg-gradient-to-r from-indigo-600 to-violet-600
        px-5 py-2.5
        text-sm font-medium text-white
        shadow-md shadow-indigo-200
        transition-all duration-300
        hover:from-indigo-700
        hover:to-violet-700
        hover:shadow-lg hover:shadow-indigo-300/30
      "
          >
            Save Resume
          </button>
        </div>

        {/* WARNING BAR */}

        {!isResumeSaved && (
          <div
            className="
        mt-4 flex items-center gap-3
        rounded-2xl border border-amber-200
        bg-amber-50 px-4 py-3
      "
          >
            {/* ICON */}

            <div
              className="
          flex h-9 w-9 items-center justify-center
          rounded-xl bg-white text-amber-500
          shadow-sm
        "
            >
              <HiExclamationTriangle className="text-lg" />
            </div>

            {/* TEXT */}

            <div>
              <p className="text-xs font-semibold text-amber-900">
                Save your resume first
              </p>

              <p className="mt-1 text-[11px] leading-5 text-amber-700">
                You need to save your resume before previewing and downloading
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewForm;
