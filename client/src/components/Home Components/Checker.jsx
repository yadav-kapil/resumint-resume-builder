import {
  HiOutlineShieldCheck,
  HiOutlineDocumentSearch,
  HiOutlineTrendingUp,
  HiOutlineCheckCircle,
  HiOutlineChevronRight,
} from "react-icons/hi";

import {
  RiSparkling2Line,
  RiShieldCheckLine,
} from "react-icons/ri";

import dashboardImg from "../../assets/images/dashboardImg.png";

const checks = [
  {
    title: "ATS Compatibility",
    description:
      "Ensure your resume passes modern applicant tracking systems.",
    icon: <HiOutlineShieldCheck />,
  },

  {
    title: "Keyword Optimization",
    description:
      "Detect missing keywords from job descriptions instantly.",
    icon: <HiOutlineDocumentSearch />,
  },

  {
    title: "Resume Score Analysis",
    description:
      "Get a detailed ATS score with smart improvement suggestions.",
    icon: <HiOutlineTrendingUp />,
  },

  {
    title: "Formatting Validation",
    description:
      "Check readability, structure, and ATS-safe formatting.",
    icon: <HiOutlineCheckCircle />,
  },
];

const stats = [
  {
    title: "95% Accuracy",
    description: "Advanced AI-powered ATS analysis engine.",
    icon: <RiShieldCheckLine />,
  },

  {
    title: "Instant Analysis",
    description: "Get detailed resume feedback within seconds.",
    icon: <HiOutlineTrendingUp />,
  },

  {
    title: "Keyword Match",
    description: "Optimize resumes for specific job roles.",
    icon: <HiOutlineDocumentSearch />,
  },

  {
    title: "Privacy Secure",
    description: "Your uploaded resumes stay protected.",
    icon: <HiOutlineShieldCheck />,
  },
];

const Checker = () => {
  return (
    <section className="relative overflow-hidden py-20">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-0 top-10 h-[220px] w-[220px] rounded-full bg-indigo-200/20 blur-3xl" />

        <div className="absolute right-0 top-0 h-[240px] w-[240px] rounded-full bg-violet-200/20 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Badge */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-3 py-1.5 shadow-sm">
            <RiSparkling2Line className="text-sm text-indigo-600" />

            <span className="text-[13px] font-medium text-indigo-700">
              ATS Resume Checker
            </span>
          </div>
        </div>

        {/* Heading */}
        <div className="mx-auto mt-5 max-w-4xl text-center">
          <h2 className="font-outfit text-3xl font-semibold leading-tight tracking-tight text-slate-900 md:text-5xl">
            Optimize Your Resume
            <br />

            <span className="bg-gradient-to-r from-indigo-600 to-indigo-400 bg-clip-text text-transparent">
              For ATS Success.
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl font-inter text-[15px] leading-7 text-slate-600">
            Analyze your resume, improve ATS compatibility, and increase your
            chances of getting shortlisted by recruiters.
          </p>
        </div>

        {/* Main Layout */}
        <div className="mt-14 grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left Side */}
          <div className="space-y-3">
            {checks.map((check, index) => (
              <div
                key={index}
                className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white/90 px-4 py-3 shadow-[0_6px_20px_rgba(99,102,241,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(99,102,241,0.08)]"
              >
                <div className="flex items-center gap-3">
                  {/* Icon */}
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-xl text-indigo-600">
                    {check.icon}
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="font-outfit text-[16px] font-semibold text-slate-900">
                      {check.title}
                    </h3>

                    <p className="mt-1 max-w-[260px] text-[13px] leading-5 text-slate-600">
                      {check.description}
                    </p>
                  </div>
                </div>

                {/* Arrow */}
                <button className="ml-3 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-all duration-200 group-hover:border-indigo-200 group-hover:bg-indigo-50 group-hover:text-indigo-600">
                  <HiOutlineChevronRight className="text-base" />
                </button>
              </div>
            ))}
          </div>

          {/* Right Dashboard */}
          <div className="relative">
            {/* Glow */}
            <div className="absolute inset-0 -z-10 rounded-[40px] bg-indigo-200/20 blur-3xl" />

            <div className="overflow-hidden rounded-[24px] border border-slate-200 bg-white/90 shadow-[0_10px_40px_rgba(99,102,241,0.08)]">
              <img
                src={dashboardImg}
                alt="ATS Resume Checker Dashboard"
                className="w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-14 rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-[0_8px_30px_rgba(99,102,241,0.05)]">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="flex items-start gap-3 rounded-xl"
              >
                {/* Icon */}
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-lg text-indigo-600">
                  {stat.icon}
                </div>

                {/* Content */}
                <div>
                  <h4 className="font-outfit text-[16px] font-semibold text-slate-900">
                    {stat.title}
                  </h4>

                  <p className="mt-1 text-[13px] leading-5 text-slate-600">
                    {stat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Checker;