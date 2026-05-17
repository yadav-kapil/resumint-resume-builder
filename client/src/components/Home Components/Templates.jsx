import { useState } from "react"

import {
  FaArrowLeft,
  FaArrowRight,
  FaCheckCircle,
  FaDownload,
  FaEye,
  FaFileAlt,
  FaMagic,
  FaShieldAlt,
} from "react-icons/fa"

import resumeTemplate1 from "../../assets/ResumeTemplates/resumeTemplate1.jpeg"
import resumeTemplate2 from "../../assets/ResumeTemplates/resumeTemplate2.jpeg"
import resumeTemplate3 from "../../assets/ResumeTemplates/resumeTemplate3.jpeg"
import resumeTemplate4 from "../../assets/ResumeTemplates/resumeTemplate4.jpeg"
import resumeTemplate5 from "../../assets/ResumeTemplates/resumeTemplate5.jpeg"
import resumeTemplate6 from "../../assets/ResumeTemplates/resumeTemplate6.jpeg"

const templates = [
  {
    id: 1,
    image: resumeTemplate1,
    title: "Modern Professional",
    badge1: "ATS Friendly",
    badge2: "Popular",
    category: "Modern",
  },
  {
    id: 2,
    image: resumeTemplate2,
    title: "Minimal Elegant",
    badge1: "ATS Friendly",
    badge2: "Clean",
    category: "Minimal",
  },
  {
    id: 3,
    image: resumeTemplate3,
    title: "Developer Pro",
    badge1: "ATS Friendly",
    badge2: "High Match",
    category: "ATS Friendly",
  },
  {
    id: 4,
    image: resumeTemplate4,
    title: "Creative Designer",
    badge1: "ATS Friendly",
    badge2: "Design Focused",
    category: "Creative",
  },
  {
    id: 5,
    image: resumeTemplate5,
    title: "Executive Elite",
    badge1: "ATS Friendly",
    badge2: "Executive",
    category: "Executive",
  },
  {
    id: 6,
    image: resumeTemplate6,
    title: "Clean Classic",
    badge1: "ATS Friendly",
    badge2: "Minimal",
    category: "Minimal",
  },
]

const filters = ["All Templates", "ATS Friendly", "Modern", "Minimal", "Creative", "Executive"]

const VISIBLE_LG = 4
const VISIBLE_MOBILE = 1

const Templates = () => {
  const [activeFilter, setActiveFilter] = useState("All Templates")
  const [page, setPage] = useState(0)

  const filteredTemplates =
    activeFilter === "All Templates"
      ? templates
      : templates.filter((t) => t.category === activeFilter)

  // Reset page when filter changes
  const handleFilter = (filter) => {
    setActiveFilter(filter)
    setPage(0)
  }

  // Responsive: determine visible count via CSS, but we need JS for slicing
  // We'll render two separate sliced views and show/hide via CSS
  const totalLg = Math.ceil(filteredTemplates.length / VISIBLE_LG)
  const totalMobile = filteredTemplates.length

  const lgStart = page * VISIBLE_LG
  const lgSlice = filteredTemplates.slice(lgStart, lgStart + VISIBLE_LG)

  const mobileIndex = page % filteredTemplates.length
  const mobileSlice = filteredTemplates[mobileIndex] ? [filteredTemplates[mobileIndex]] : []

  const canPrevLg = page > 0
  const canNextLg = lgStart + VISIBLE_LG < filteredTemplates.length

  const handlePrev = () => setPage((p) => Math.max(0, p - 1))
  const handleNext = () => {
    // For lg: page by 4; for mobile: page by 1
    // We unify into per-item pages and derive slices from that
    setPage((p) => {
      const maxPage = Math.max(0, filteredTemplates.length - 1)
      return Math.min(p + 1, maxPage)
    })
  }

  const canPrev = page > 0
  const canNext = page < filteredTemplates.length - 1

  // lg shows 4 at a time — recalculate properly
  const lgPage = Math.floor(page / VISIBLE_LG)
  const lgSliceFinal = filteredTemplates.slice(lgPage * VISIBLE_LG, lgPage * VISIBLE_LG + VISIBLE_LG)
  const canNextLgFinal = lgPage * VISIBLE_LG + VISIBLE_LG < filteredTemplates.length
  const canPrevLgFinal = lgPage > 0

  return (
    <section id="templates" className="relative overflow-hidden px-4 py-14 md:px-6 md:py-16">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-[#fcfcff]" />

      {/* Glow */}
      <div className="absolute left-1/2 top-20 -z-10 h-[300px] w-[300px] -translate-x-1/2 rounded-full bg-violet-300/20 blur-3xl" />

      <div className="mx-auto max-w-6xl">
        {/* Badge */}
        <div className="mb-4 flex justify-center">
          <div className="flex items-center gap-2 rounded-full border border-violet-200 bg-white px-4 py-1.5 text-xs font-medium text-violet-600 shadow-sm">
            <FaMagic size={11} />
            Designed to Impress. Built to Pass ATS.
          </div>
        </div>

        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 md:text-5xl">
            Professional Templates
            <br />
            <span className="bg-gradient-to-r from-indigo-600 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
              For Every Career
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-slate-600">
            Choose from ATS-optimized templates designed by hiring experts.
            Stand out and get noticed for the right reasons.
          </p>
        </div>

        {/* Filters */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          {filters.map((item) => (
            <button
              key={item}
              onClick={() => handleFilter(item)}
              className={`rounded-full px-5 py-2 text-xs font-semibold transition hover:scale-105 ${
                activeFilter === item
                  ? "bg-gradient-to-r from-indigo-600 to-violet-500 text-white shadow-md shadow-violet-500/20"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-violet-300 hover:text-violet-600"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Templates Carousel */}
        <div className="relative mt-10">
          {/* ── DESKTOP: show 4, page by 4 ── */}
          {filteredTemplates.length > 0 ? (
            <>
              {/* Desktop Grid */}
              <div className="hidden lg:block">
                <div className="grid grid-cols-4 gap-5">
                  {lgSliceFinal.map((template) => (
                    <TemplateCard key={template.id} template={template} />
                  ))}
                </div>

                {/* Desktop Arrows */}
                {filteredTemplates.length > VISIBLE_LG && (
                  <div className="mt-6 flex items-center justify-center gap-3">
                    <button
                      onClick={() => setPage((p) => Math.max(0, p - VISIBLE_LG))}
                      disabled={!canPrevLgFinal}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white shadow transition hover:scale-110 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <FaArrowLeft className="text-xs text-violet-600" />
                    </button>
                    <span className="text-xs text-slate-500">
                      {lgPage + 1} / {Math.ceil(filteredTemplates.length / VISIBLE_LG)}
                    </span>
                    <button
                      onClick={() => setPage((p) => Math.min(p + VISIBLE_LG, filteredTemplates.length - 1))}
                      disabled={!canNextLgFinal}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white shadow transition hover:scale-110 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <FaArrowRight className="text-xs text-violet-600" />
                    </button>
                  </div>
                )}
              </div>

              {/* Mobile: show 1 at a time */}
              <div className="lg:hidden">
                <div className="relative flex items-center gap-3">
                  <button
                    onClick={handlePrev}
                    disabled={!canPrev}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white shadow transition hover:scale-110 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <FaArrowLeft className="text-xs text-violet-600" />
                  </button>

                  <div className="flex-1">
                    {mobileSlice.map((template) => (
                      <TemplateCard key={template.id} template={template} />
                    ))}
                  </div>

                  <button
                    onClick={handleNext}
                    disabled={!canNext}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white shadow transition hover:scale-110 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <FaArrowRight className="text-xs text-violet-600" />
                  </button>
                </div>

                {/* Mobile dots */}
                <div className="mt-4 flex justify-center gap-1.5">
                  {filteredTemplates.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setPage(i)}
                      className={`h-1.5 rounded-full transition-all ${
                        i === page ? "w-5 bg-violet-600" : "w-1.5 bg-slate-300"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-50 text-violet-400">
                <FaFileAlt size={22} />
              </div>
              <p className="mt-3 text-base font-semibold text-slate-700">No templates found</p>
              <p className="mt-1 text-sm text-slate-500">Try selecting a different category.</p>
            </div>
          )}
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 rounded-[24px] border border-slate-200 bg-white/80 px-6 py-6 shadow-sm backdrop-blur-xl">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
            {/* Left */}
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-500 text-white shadow">
                <FaShieldAlt size={16} />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  ATS-optimized and recruiter-approved
                </h3>
                <p className="mt-0.5 text-sm text-slate-500">
                  Every template follows industry best practices to pass ATS systems.
                </p>
              </div>
            </div>

            {/* CTA Button */}
            <button className="flex shrink-0 items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:opacity-90 hover:scale-105">
              <FaMagic size={13} />
              Generate Your Own
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

const TemplateCard = ({ template }) => (
  <div className="group relative overflow-hidden rounded-[24px] border border-slate-200/80 bg-white/80 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-violet-300 hover:shadow-[0_16px_50px_-12px_rgba(124,58,237,0.22)]">
    {/* Glow */}
    <div className="absolute inset-0 bg-gradient-to-br from-violet-500/[0.03] via-transparent to-indigo-500/[0.03]" />

    {/* Image */}
    <div className="relative p-2.5">
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <img
          src={template.image}
          alt={template.title}
          className="h-[300px] w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-2.5 flex items-end justify-center overflow-hidden rounded-xl bg-gradient-to-t from-black/50 via-black/0 to-transparent opacity-0 transition duration-300 group-hover:opacity-100">
        <button className="mb-3 flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-violet-700 shadow-xl">
          <FaEye size={11} />
          Live Preview
        </button>
      </div>
    </div>

    {/* Content */}
    <div className="space-y-2.5 px-4 pb-4 pt-1">
      {/* Top */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-slate-900">{template.title}</h3>
          <p className="mt-0.5 text-xs text-slate-500">ATS optimized resume</p>
        </div>
        <div className="shrink-0 rounded-full bg-violet-100 p-1.5">
          <FaCheckCircle className="text-[10px] text-violet-600" />
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5">
        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
          {template.badge1}
        </span>
        <span className="rounded-full bg-violet-100 px-2 py-0.5 text-[10px] font-semibold text-violet-700">
          {template.badge2}
        </span>
      </div>

      {/* Buttons */}
      <div className="flex gap-2">
        <button className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-500 px-3 py-2 text-xs font-semibold text-white shadow shadow-violet-500/20 transition hover:opacity-90">
          <FaEye size={11} />
          Preview
        </button>
        <button className="flex items-center justify-center rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-600 transition hover:border-violet-300 hover:text-violet-600">
          <FaDownload size={11} />
        </button>
      </div>
    </div>
  </div>
)

export default Templates