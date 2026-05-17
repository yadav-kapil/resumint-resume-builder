import {
  HiOutlineUserAdd,
  HiOutlineDocumentText,
  HiOutlineDownload,
} from "react-icons/hi";

import {
  RiSparkling2Line,
  RiShieldCheckLine,
} from "react-icons/ri";

import { FaStar } from "react-icons/fa";

const steps = [
  {
    id: "01",
    title: "Sign Up",
    description:
      "Create your account and get access to AI-powered resume tools.",
    icon: <HiOutlineUserAdd />,
    badge: "Quick & Secure",
  },

  {
    id: "02",
    title: "Add Details",
    description:
      "Fill in your education, skills, experience, and projects.",
    icon: <HiOutlineDocumentText />,
    badge: "Smart Suggestions",
  },

  {
    id: "03",
    title: "Download Resume",
    description:
      "Generate and download a professional ATS-friendly resume.",
    icon: <HiOutlineDownload />,
    badge: "ATS Optimized",
  },
];

const stats = [
  {
    value: "500K+",
    label: "Resumes Created",
    icon: <HiOutlineUserAdd />,
  },

  {
    value: "4.8/5",
    label: "User Rating",
    icon: <FaStar />,
  },

  {
    value: "ATS",
    label: "Friendly",
    icon: <RiShieldCheckLine />,
  },

  {
    value: "100%",
    label: "Data Secure",
    icon: <RiShieldCheckLine />,
  },
];

const Steps = () => {
  return (
    <section id="features" className="relative">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 h-[220px] w-[220px] rounded-full bg-indigo-200/20 blur-3xl" />

        <div className="absolute right-0 top-10 h-[240px] w-[240px] rounded-full bg-violet-200/20 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-5 md:px-8">
        {/* Badge */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-3 py-1.5 shadow-sm">
            <RiSparkling2Line className="text-sm text-indigo-600" />

            <span className="text-[13px] font-medium text-indigo-700">
              Powered by AI
            </span>
          </div>
        </div>

        {/* Heading */}
        <div className="mx-auto mt-5 max-w-3xl text-center">
          <h2 className="font-outfit text-3xl font-semibold leading-tight tracking-tight text-slate-900 md:text-5xl">
            Generate Resume in
            <br />

            <span className="bg-gradient-to-r from-indigo-600 to-indigo-400 bg-clip-text text-transparent">
              3 Simple Steps
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl font-inter text-[15px] leading-7 text-slate-600">
            Create a professional ATS-friendly resume in minutes with our
            AI-powered platform.
          </p>
        </div>

        {/* Steps */}
        <div className="relative mt-16 grid gap-6 lg:grid-cols-3">
          {/* Connection Line */}
          <div className="absolute left-1/2 top-20 hidden h-[2px] w-[58%] -translate-x-1/2 border-t-2 border-dashed border-indigo-200 lg:block" />

          {steps.map((step) => (
            <div
              key={step.id}
              className="relative rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-[0_8px_30px_rgba(99,102,241,0.06)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(99,102,241,0.10)]"
            >
              {/* Step Number */}
              <div className="absolute -top-4 left-1/2 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white shadow-md shadow-indigo-200">
                {step.id}
              </div>

              {/* Icon */}
              <div className="mx-auto mt-4 flex h-20 w-20 items-center justify-center rounded-2xl bg-indigo-50 text-4xl text-indigo-600">
                {step.icon}
              </div>

              {/* Content */}
              <div className="mt-5 text-center">
                <h3 className="font-outfit text-xl font-semibold text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-3 font-inter text-[14px] leading-6 text-slate-600">
                  {step.description}
                </p>
              </div>

              {/* Bottom Badge */}
              <div className="mt-5 flex justify-center">
                <div className="inline-flex items-center gap-2 rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-[13px] font-medium text-indigo-700">
                  <RiShieldCheckLine className="text-sm" />
                  {step.badge}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-12 rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-[0_8px_30px_rgba(99,102,241,0.05)] backdrop-blur-xl">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="flex items-center gap-4 rounded-xl p-2"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-xl text-indigo-600">
                  {stat.icon}
                </div>

                <div>
                  <h4 className="font-outfit text-xl font-semibold text-slate-900">
                    {stat.value}
                  </h4>

                  <p className="mt-0.5 text-[13px] text-slate-600">
                    {stat.label}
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

export default Steps;