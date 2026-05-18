import {
  HiArrowPath,
  HiSparkles,
  HiWrenchScrewdriver,
} from "react-icons/hi2";

const UpdateExisting = () => {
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
          Resume Update Tool is currently unavailable
        </h2>

        {/* DESCRIPTION */}

        <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
          We’re building an advanced resume updating workflow that will
          help you upload, improve, and modernize your existing resumes
          with AI-powered enhancements and ATS optimization.
        </p>

        {/* INFO BOX */}

        <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
          
          <div className="flex items-start gap-4">
            
            {/* ICON */}

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-600">
              <HiArrowPath className="text-xl" />
            </div>

            {/* CONTENT */}

            <div>
              
              <h3 className="text-sm font-semibold text-slate-900">
                Coming Soon
              </h3>

              <p className="mt-1 text-sm leading-6 text-slate-600">
                Resume upload, AI rewriting, content enhancement,
                formatting improvements, keyword optimization, and smart
                update suggestions will be available soon.
              </p>
            </div>
          </div>
        </div>

        {/* FOOTER */}

        <div className="mt-6 flex items-center gap-2 text-xs font-medium text-slate-500">
          
          <HiSparkles className="text-sm text-indigo-500" />

          AI-powered resume modernization features are under development.
        </div>
      </div>
    </section>
  );
};

export default UpdateExisting;