import {
  HiOutlineArrowRight,
  HiOutlineDocumentAdd,
  HiOutlineDocumentText,
  HiOutlineShieldCheck,
  HiOutlineSparkles,
  HiOutlineTemplate,
  HiOutlineUpload,
} from "react-icons/hi";
import { NavLink } from 'react-router';

const quickActions = [
  {
    title: "Create Resume",
    description: "Build a professional resume from scratch with AI",
    icon: HiOutlineDocumentAdd,
  },
  {
    title: "ATS Checker",
    description: "Check your resume score and get suggestions",
    icon: HiOutlineShieldCheck,
  },
  {
    title: "Update Existing",
    description: "Upload your resume and improve it with AI",
    icon: HiOutlineUpload,
  },
  {
    title: "Browse Templates",
    description: "Choose modern ATS-friendly templates",
    icon: HiOutlineTemplate,
  },
];

const stats = [
  { label: "Resumes Created", value: "12", change: "20%" },
  { label: "Average ATS Score", value: "78%", change: "12%" },
  { label: "Total Downloads", value: "34", change: "18%" },
  { label: "Templates Used", value: "6", change: "10%" },
];

const Dashboard = () => {
  return (
    <div className="space-y-5">
      
      {/* HERO */}

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        
        <div className="grid gap-6 bg-gradient-to-r from-white via-indigo-50 to-violet-100 p-6 md:grid-cols-[1fr_320px] md:p-7">
          
          {/* LEFT */}

          <div>
            
            <h2 className="text-xl font-semibold tracking-tight text-slate-950 md:text-2xl">
              Welcome back, User!
            </h2>

            <h3 className="mt-2 text-xl font-semibold tracking-tight text-indigo-600 md:text-2xl">
              Let AI craft your next opportunity.
            </h3>

            <p className="mt-4 max-w-lg text-sm leading-6 text-slate-600">
              Build ATS-friendly resumes, optimize your profile, and
              improve your chances with smart AI-powered tools.
            </p>

            <div className="mt-6 flex flex-col gap-3 lg:flex-row">
              
              <NavLink to='/app/create-resume' className="rounded-lg bg-gradient-to-r from-indigo-600 to-violet-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:opacity-95 w-fit cursor-pointer">
                Create Resume
              </NavLink>

              <button className="rounded-lg border border-indigo-200 bg-white px-4 py-2.5 text-sm font-semibold text-indigo-600 transition hover:bg-indigo-50 w-fit cursor-pointer">
                Improve ATS Score
              </button>
            </div>
          </div>

          {/* RIGHT */}

          <div className="rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm">
            
            <p className="text-sm font-semibold text-slate-950">
              Your Resume Score
            </p>

            <div className="mt-5 flex items-center gap-5">
              
              <div className="flex h-24 w-24 items-center justify-center rounded-full border-[8px] border-indigo-500 text-3xl font-semibold text-indigo-600">
                86
              </div>

              <div className="space-y-2 text-sm text-slate-600">
                <p>Content 90/100</p>
                <p>Structure 85/100</p>
                <p>Keywords 82/100</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK ACTIONS */}

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        
        {quickActions.map((action) => {
          const Icon = action.icon;

          return (
            <div
              key={action.title}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-indigo-200 hover:shadow-md"
            >
              
              <div className="flex items-center gap-3">
                
                <div className="flex h-10 aspect-square items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-500 text-xl text-white">
                  <Icon />
                </div>

                <div>
                  
                  <h3 className="text-sm font-semibold text-slate-950">
                    {action.title}
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {action.description}
                  </p>
                </div>
              </div>

              <HiOutlineArrowRight className="shrink-0 text-lg text-slate-400" />
            </div>
          );
        })}
      </section>

      {/* STATS */}

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            
            <div className="flex items-center justify-between">
              
              <p className="text-sm font-medium text-slate-700">
                {stat.label}
              </p>

              <HiOutlineDocumentText className="text-lg text-indigo-500" />
            </div>

            <h3 className="mt-4 text-2xl font-semibold text-slate-950">
              {stat.value}
            </h3>

            <p className="mt-3 text-xs text-slate-500">
              
              <span className="font-semibold text-emerald-500">
                Up {stat.change}
              </span>{" "}
              vs last month
            </p>
          </div>
        ))}
      </section>

      {/* BOTTOM */}

      <section className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        
        {/* RECENT */}

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          
          <h3 className="font-semibold text-slate-950">
            Recent Resumes
          </h3>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            View recently edited resumes, ATS scores, templates,
            and resume activity.
          </p>
        </div>

        {/* AI */}

        <div className="rounded-xl border border-indigo-200 bg-white p-5 shadow-sm">
          
          <div className="flex items-center gap-2">
            
            <HiOutlineSparkles className="text-lg text-indigo-600" />

            <h3 className="font-semibold text-slate-950">
              AI Assistant
            </h3>
          </div>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Get intelligent suggestions to improve wording,
            ATS score, formatting, and resume impact.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;