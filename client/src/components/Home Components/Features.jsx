import {
  HiOutlineLink,
  HiOutlineSparkles,
  HiOutlineDocumentText,
  HiOutlineDownload,
  HiOutlineArrowRight,
} from "react-icons/hi";

import {
  RiSparkling2Line,
  RiFilePdf2Line,
  RiFileWord2Line,
} from "react-icons/ri";

import { LuLink } from "react-icons/lu";

import linkPreview from "../../assets/images/linkPreview.png";
import impactScore from "../../assets/images/impactScore.png";

const exportOptions = [
  {
    title: "PDF Document",
    subtitle: "Best for ATS & printing",
    icon: <RiFilePdf2Line />,
    iconBg: "bg-red-50",
    iconColor: "text-red-500",
  },

  {
    title: "Word Document",
    subtitle: "Easy to edit & customize",
    icon: <RiFileWord2Line />,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-500",
  },

  {
    title: "Sharable Link",
    subtitle: "Share with anyone online",
    icon: <LuLink />,
    iconBg: "bg-indigo-50",
    iconColor: "text-indigo-600",
  },
];

const Features = () => {
  return (
    <section className="relative overflow-hidden py-20">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-0 top-10 h-[240px] w-[240px] rounded-full bg-indigo-200/20 blur-3xl" />

        <div className="absolute right-0 top-0 h-[260px] w-[260px] rounded-full bg-violet-200/20 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Badge */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-3 py-1.5 shadow-sm">
            <RiSparkling2Line className="text-sm text-indigo-600" />

            <span className="text-[13px] font-medium text-indigo-700">
              AI-Powered Features
            </span>
          </div>
        </div>

        {/* Heading */}
        <div className="mx-auto mt-5 max-w-4xl text-center">
          <h2 className="font-outfit text-3xl font-semibold leading-tight tracking-tight text-slate-900 md:text-5xl">
            Powerful Tools to Build
            <br />
            <span className="bg-gradient-to-r from-indigo-600 to-indigo-400 bg-clip-text text-transparent">
              Smarter Resumes
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl font-inter text-[15px] leading-7 text-slate-600">
            AI-powered tools to create, enhance, and share your resume with
            confidence.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* LEFT BIG CARD */}
          <div className="flex flex-col rounded-[32px] border border-slate-200 bg-white/90 p-6 shadow-[0_8px_30px_rgba(99,102,241,0.05)] lg:col-span-7">
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-2xl text-white shadow-lg shadow-indigo-200">
                  <HiOutlineLink />
                </div>

                <div>
                  <h3 className="font-outfit text-2xl font-semibold text-slate-900">
                    Sharable Link Preview
                  </h3>

                  <p className="mt-2 max-w-md text-[14px] leading-6 text-slate-600">
                    Create a custom shareable link for your resume and track
                    profile views.
                  </p>
                </div>
              </div>
            </div>

            {/* Image */}
            <div className="mt-6 flex-1 overflow-hidden rounded-2xl border border-slate-200">
              <img
                src={linkPreview}
                alt="Link Preview"
                className="h-full w-full object-fit object-top"
              />
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              {/* Icon */}
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                <HiOutlineLink className="text-lg" />
              </div>

              {/* Link */}
              <div className="flex-1 truncate text-[14px] font-medium text-slate-700">
                https://resumint.com/r/john-doe
              </div>

              {/* Copy Button */}
              <button className="rounded-xl bg-indigo-600 px-4 py-2 text-[13px] font-medium text-white transition hover:bg-indigo-700">
                Copy Link
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {/* Enhance Summary */}
            <div className="rounded-[32px] border border-slate-200 bg-white/90 p-5 shadow-[0_8px_30px_rgba(99,102,241,0.05)]">
              {/* Header */}
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-xl text-white shadow-lg shadow-indigo-200">
                  <HiOutlineSparkles />
                </div>

                <div>
                  <h3 className="font-outfit text-xl font-semibold text-slate-900">
                    Enhance Summary with AI
                  </h3>

                  <p className="mt-2 text-[14px] leading-6 text-slate-600">
                    AI rewrites your summary to sound more professional and
                    impactful.
                  </p>
                </div>
              </div>

              {/* Demo */}
              <div className="mt-6 flex max-md:flex-col items-stretch gap-3">
                {/* Original */}
                <div className="flex flex-1 flex-col rounded-2xl border border-slate-200 bg-white p-4">
                  <p className="mb-4 text-[13px] font-semibold text-slate-800">
                    Original Summary
                  </p>

                  <div className="flex-1 space-y-3">
                    <div className="h-2.5 rounded-full bg-slate-200" />
                    <div className="h-2.5 w-[85%] rounded-full bg-slate-200" />
                    <div className="h-2.5 w-[70%] rounded-full bg-slate-200" />
                    <div className="h-2.5 w-[45%] rounded-full bg-slate-200" />
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex shrink-0 items-center justify-center">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-50 text-base text-indigo-600 max-md:rotate-90">
                    <HiOutlineArrowRight />
                  </div>
                </div>

                {/* Enhanced */}
                <div className="flex flex-1 flex-col rounded-2xl border border-indigo-200 bg-indigo-50/40 p-4">
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <p className="text-[13px] font-semibold text-slate-800">
                      AI Enhanced
                    </p>

                    <span className="rounded-full bg-emerald-100 px-2 py-1 text-[10px] font-medium text-emerald-600">
                      Improved
                    </span>
                  </div>

                  <div className="flex-1 space-y-3">
                    <div className="h-2.5 rounded-full bg-indigo-300" />
                    <div className="h-2.5 rounded-full bg-indigo-300" />
                    <div className="h-2.5 w-[80%] rounded-full bg-indigo-300" />
                    <div className="h-2.5 w-[50%] rounded-full bg-indigo-300" />
                  </div>

                  <button className="mt-6 w-fit rounded-xl border border-indigo-200 bg-white px-4 py-2 text-[13px] font-medium text-indigo-600 transition hover:bg-indigo-50">
                    Apply Changes
                  </button>
                </div>
              </div>
            </div>

            {/* Update Resume */}
            <div className="flex flex-1 flex-col rounded-[32px] border border-slate-200 bg-white/90 p-5 shadow-[0_8px_30px_rgba(99,102,241,0.05)]">
              {/* Header */}
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-xl text-white shadow-lg shadow-indigo-200">
                  <HiOutlineDocumentText />
                </div>

                <div>
                  <h3 className="font-outfit text-xl font-semibold text-slate-900">
                    Update Existing Resume
                  </h3>

                  <p className="mt-2 text-[14px] leading-6 text-slate-600">
                    Upload your resume and let AI improve formatting and
                    content.
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="mt-6 flex max-md:flex-col flex-1 items-stretch gap-3">
                {/* Upload Box */}
                <div className="flex flex-1 flex-col justify-center rounded-2xl border-2 border-dashed border-indigo-200 bg-white p-4">
                  <div className="flex flex-col items-center justify-center text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-xl text-indigo-600">
                      <HiOutlineDocumentText />
                    </div>

                    <h4 className="mt-3 text-[14px] font-semibold text-slate-900">
                      Upload Your Resume
                    </h4>

                    <p className="mt-1 text-[11px] text-slate-500">
                      PDF, DOCX up to 10MB
                    </p>

                    <button className="mt-4 rounded-xl bg-indigo-600 px-4 py-2 text-[13px] font-medium text-white transition hover:bg-indigo-700">
                      Upload Resume
                    </button>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex shrink-0 items-center justify-center">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-50 text-base text-indigo-600 max-md:rotate-90">
                    <HiOutlineArrowRight />
                  </div>
                </div>

                {/* Impact Score */}
                <div className="flex flex-1 items-center overflow-hidden rounded-2xl border border-indigo-200 bg-indigo-50/40">
                  <img
                    src={impactScore}
                    alt="Impact Score"
                    className="w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* BOTTOM FULL WIDTH */}
          <div className="rounded-[32px] border border-slate-200 bg-white/90 p-6 shadow-[0_8px_30px_rgba(99,102,241,0.05)] lg:col-span-12">
            {/* Header */}
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-2xl text-white shadow-lg shadow-indigo-200">
                <HiOutlineDownload />
              </div>

              <div>
                <h3 className="font-outfit text-2xl font-semibold text-slate-900">
                  Multiple Export Options
                </h3>

                <p className="mt-2 text-[14px] leading-6 text-slate-600">
                  Download your resume in different formats instantly or share
                  online.
                </p>
              </div>
            </div>

            {/* Export Cards */}
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {exportOptions.map((item) => (
                <div
                  key={item.title}
                  className="group flex items-center justify-between rounded-2xl border border-slate-200 p-4 transition-all duration-200 hover:border-indigo-200 hover:bg-indigo-50/30"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${item.iconBg} ${item.iconColor}`}
                    >
                      {item.icon}
                    </div>

                    <div>
                      <h4 className="font-medium text-slate-900">
                        {item.title}
                      </h4>

                      <p className="mt-1 text-[12px] text-slate-500">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>

                  <HiOutlineArrowRight className="text-lg text-slate-400 transition group-hover:text-indigo-600" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;