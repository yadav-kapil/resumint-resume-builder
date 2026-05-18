import {
  HiSparkles,
  HiWrenchScrewdriver,
  HiDocumentPlus,
} from "react-icons/hi2";
import { NavLink } from "react-router";

const ResumeLinkdin = () => {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* TOP STRIP */}

      <div className="h-1 w-full bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500" />

      <div className="p-6 md:p-8">
        {/* BADGE */}

        <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-semibold tracking-wide text-amber-700">
          <HiWrenchScrewdriver className="text-sm" />
          Feature In Progress
        </div>

        {/* TITLE */}

        <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-950 md:text-3xl">
          LinkedIn Resume Import is currently unavailable
        </h2>

        {/* DESCRIPTION */}

        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
          We’re building a smart LinkedIn import system that will help you
          instantly generate professional resumes directly from your LinkedIn
          profile data.
        </p>

        {/* INFO BOX */}

        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <div className="flex items-start gap-4">
            {/* ICON */}

            <div className="flex h-11 w-11 aspect-square items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
              <HiSparkles className="text-xl" />
            </div>

            {/* CONTENT */}

            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Coming Soon
              </h3>

              <p className="mt-1 text-sm leading-6 text-slate-600">
                One-click LinkedIn import, AI-enhanced summaries, automatic
                skill extraction, and optimized ATS resume generation will be
                available soon.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}

        <div className="mt-7 flex flex-col gap-3">
          <p className="text-xs text-slate-500">
            Start building your resume manually while this feature is in
            development.
          </p>
          <NavLink to='/app/create-resume' className="inline-flex items-center gap-2 w-fit rounded-xl bg-gradient-to-r from-indigo-600 to-violet-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition hover:opacity-95 cursor-pointer">
            <HiDocumentPlus className="text-base" />
            Create From Scratch
          </NavLink>
        </div>
      </div>
    </section>
  );
};

export default ResumeLinkdin;
