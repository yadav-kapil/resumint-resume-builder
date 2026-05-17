import { Link, Outlet } from "react-router";
import {
  HiOutlineChartBar,
  HiOutlineDocumentText,
  HiOutlineHome,
  HiOutlineSparkles,
} from "react-icons/hi";

import logo from "../assets/images/logo.png";

const featureList = [
  {
    title: "AI Resume Builder",
    description: "Generate professional resumes in minutes.",
    icon: HiOutlineSparkles,
  },
  {
    title: "ATS Score Analyzer",
    description: "Get insights and improve your ATS score.",
    icon: HiOutlineChartBar,
  },
  {
    title: "Smart Suggestions",
    description: "AI tips to highlight your strengths.",
    icon: HiOutlineDocumentText,
  },
];

const AuthLayout = () => {
  return (
    <div className="min-h-screen overflow-hidden bg-[#fbfbff] text-slate-950">
      <div className="grid min-h-screen lg:grid-cols-[1fr_0.88fr]">
        <section className="relative hidden min-h-screen flex-col px-10 py-7 lg:flex xl:px-14">
          <Link to="/" className="flex w-fit items-center gap-3">
            <img
              src={logo}
              alt="Resumint"
              className="h-9 w-9 rounded-xl object-contain"
            />
            <span className="text-xl font-semibold tracking-tight">
              Resumint
            </span>
          </Link>

          <div className="flex flex-1 flex-col justify-center pb-5">
            <div className="max-w-lg">
              <div className="inline-flex items-center gap-2 rounded-lg border border-indigo-100 bg-indigo-50 px-3.5 py-1.5 text-xs font-medium text-indigo-600">
                <HiOutlineSparkles className="text-base" />
                AI-Powered Career Assistant
              </div>

              <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight text-slate-950 xl:text-5xl">
                AI-Powered Resumes.
                <br />
                <span className="bg-gradient-to-r from-indigo-600 to-fuchsia-500 bg-clip-text text-transparent">
                  Real
                </span>{" "}
                Opportunities.
              </h1>

              <p className="mt-4 max-w-md text-base leading-7 text-slate-600">
                Create ATS-optimized resumes, improve your score, and get hired
                faster with the power of AI.
              </p>

              <div className="mt-6 space-y-4">
                {featureList.map((feature) => {
                  const Icon = feature.icon;

                  return (
                    <div key={feature.title} className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-lg text-indigo-600">
                        <Icon />
                      </div>

                      <div>
                        <h3 className="font-semibold text-slate-950">
                          {feature.title}
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-slate-500">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 max-w-lg -rotate-2 rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-2xl shadow-indigo-100/70 backdrop-blur-xl">
              <div className="grid grid-cols-[46px_1fr] gap-3">
                <div className="rounded-xl border border-slate-100 bg-white p-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-violet-500 text-white">
                    <HiOutlineHome className="text-lg" />
                  </div>
                  <div className="mt-3 space-y-2.5 text-slate-300">
                    <HiOutlineChartBar />
                    <HiOutlineDocumentText />
                    <HiOutlineSparkles />
                  </div>
                </div>

                <div className="rounded-xl border border-slate-100 bg-white p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-slate-500">
                        Your Resume Score
                      </p>
                      <div className="mt-3 flex h-20 w-20 items-center justify-center rounded-full border-[7px] border-indigo-500 text-2xl font-semibold text-indigo-600">
                        86
                      </div>
                    </div>

                    <div className="flex-1">
                      <h3 className="text-sm font-semibold text-slate-950">
                        Full Stack Developer
                      </h3>
                      <div className="mt-4 space-y-2.5">
                        <div className="h-2.5 rounded-full bg-slate-100" />
                        <div className="h-2.5 w-4/5 rounded-full bg-slate-100" />
                        <div className="h-2.5 w-2/3 rounded-full bg-slate-100" />
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex justify-end">
                    <span className="rounded-lg bg-emerald-100 px-3 py-1.5 text-xs font-semibold text-emerald-600">
                      Perfect Match
                    </span>
                  </div>
                </div>
              </div>

              <div className="absolute -right-6 top-6 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs font-semibold text-slate-700 shadow-xl">
                ATS Optimized
              </div>
            </div>
          </div>
        </section>

        <main className="flex min-h-screen items-center justify-center px-5 py-6 sm:px-8 lg:px-8">
          <div className="bg-black w-full max-w-[500px] rounded-3xl border border-slate-200 bg-white/90 px-6 py-7 shadow-2xl shadow-indigo-100/60 backdrop-blur-xl sm:px-9 sm:py-9 xl:px-11">
            <div className="mb-6 flex items-center gap-3 lg:hidden">
              <img
                src={logo}
                alt="Resumint"
                className="h-9 w-9 rounded-xl object-contain"
              />
              <span className="text-xl font-semibold tracking-tight">
                Resumint
              </span>
            </div>

            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AuthLayout;
