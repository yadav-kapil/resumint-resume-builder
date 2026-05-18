import { RiSparkling2Line } from "react-icons/ri";
import { HiArrowRight } from "react-icons/hi";
import { PiMagicWand } from "react-icons/pi";
import { NavLink } from 'react-router';

const Hero = () => {
  return (
    <section className="relative overflow-hidden pt-20">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-[#d7bef4] opacity-70 blur-[100px]" />

        <div className="absolute right-0 top-20 h-[240px] w-[240px] rounded-full bg-indigo-200/40 blur-3xl" />
      </div>

      <div className="mx-auto flex min-h-[calc(100vh-90px)] max-w-7xl flex-col items-center justify-center px-5 pb-16 pt-14 text-center md:px-8">
        {/* Badge */}
        <a
          href="/"
          className="group mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/80 px-2 py-1.5 pr-4 shadow-sm backdrop-blur-sm transition-all duration-200 hover:border-indigo-300 hover:shadow-md"
        >
          <span className="rounded-full bg-indigo-600 px-3 py-1 text-[10px] font-semibold uppercase tracking-wide text-white shadow-sm">
            NEW
          </span>

          <div className="flex items-center gap-2 text-indigo-700">
            <RiSparkling2Line className="text-sm" />

            <span className="text-[13px] font-medium">
              AI-powered resume generation
            </span>

            <HiArrowRight className="text-sm transition-transform duration-200 group-hover:translate-x-0.5" />
          </div>
        </a>

        {/* Heading */}
        <h1 className="max-w-4xl px-2 font-outfit text-4xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
          Build a{" "}
          <span className="bg-gradient-to-r from-indigo-600 to-pink-400 bg-clip-text text-transparent">
            professional resume
          </span>{" "}
          in minutes
        </h1>

        {/* Description */}
        <p className="mt-5 max-w-2xl px-2 font-inter text-[15px] leading-7 text-slate-600 md:text-base">
          Create ATS-friendly resumes, optimize content with AI, and stand out
          to recruiters with beautifully designed templates.
        </p>

        {/* CTA Buttons */}
        <div className="z-[1] mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <NavLink to='/app/create-resume' className="group flex items-center justify-center gap-2 rounded-md bg-indigo-600 px-6 py-3 text-[15px] font-medium text-white transition-all duration-200 hover:bg-indigo-700 cursor-pointer">
            <PiMagicWand className="text-lg transition-transform duration-200 group-hover:rotate-12" />
            Generate Resume
          </NavLink>

          <button className="flex items-center justify-center gap-2 rounded-md border border-indigo-600 px-6 py-3 text-[15px] font-medium text-indigo-600 transition-all duration-200 hover:bg-indigo-50/50 cursor-pointer">
            <RiSparkling2Line className="text-base" />
            AI Features
          </button>
        </div>

        {/* Stats */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm text-slate-500">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-emerald-500" />
            ATS Optimized
          </div>

          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-indigo-500" />
            AI Content Suggestions
          </div>

          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-violet-500" />
            Modern Templates
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
