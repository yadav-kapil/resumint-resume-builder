import { useState } from "react";
import { FaLinkedinIn } from "react-icons/fa";

import {
  HiArrowRight,
  HiCheckCircle,
  HiOutlineBadgeCheck,
  HiOutlineBriefcase,
  HiOutlineClipboardCheck,
  HiOutlinePencilAlt,
  HiOutlineShieldCheck,
  HiOutlineSparkles,
  HiOutlineUser,
  HiOutlineLockClosed,
} from "react-icons/hi";
import { useNavigate } from "react-router";

const creationOptions = [
  {
    id: "build",
    title: "Start from Scratch",
    description:
      "Build your resume step-by-step with AI suggestions tailored to your profile.",
    badge: "Recommended",
    icon: HiOutlineSparkles,
    button: "Start from Scratch",

    features: [
      {
        icon: HiOutlineSparkles,
        text: "AI-powered suggestions",
      },

      {
        icon: HiOutlineBadgeCheck,
        text: "ATS optimized",
      },

      {
        icon: HiOutlinePencilAlt,
        text: "Customize sections",
      },
    ],
  },

  {
    id: "linkedin",
    title: "Import from LinkedIn",

    description:
      "Import your LinkedIn profile and instantly generate a resume.",

    icon: FaLinkedinIn,

    button: "Import from LinkedIn",

    features: [
      {
        icon: HiOutlineBriefcase,
        text: "Auto-fill experience",
      },

      {
        icon: HiOutlineSparkles,
        text: "Keep profile updated",
      },

      {
        icon: HiOutlineClipboardCheck,
        text: "Save time faster",
      },
    ],
  },
];

const securityPills = [
  {
    label: "Encrypted",
    icon: HiOutlineLockClosed,
    color: "text-indigo-600",
    bg: "bg-indigo-50",
  },

  {
    label: "Private",
    icon: HiOutlineShieldCheck,
    color: "text-violet-600",
    bg: "bg-violet-50",
  },

  {
    label: "Secure",
    icon: HiCheckCircle,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
];


const CreateResumeMain = () => {
  const [selectedOption, setSelectedOption] = useState("build");
  const navigate = useNavigate();
  const handleCreateButton = (link) => {
    navigate(`/app/create-resume/${link}`)
  }
  
  return (
    <div className="mx-auto w-full max-w-[1120px] px-4 pt-6 pb-8">
      {/* HERO */}

      <section className="grid items-center gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-lg border border-indigo-100 bg-white px-3 py-1.5 text-xs font-semibold text-indigo-600 shadow-sm">
            <HiOutlineSparkles className="text-sm" />
            Create New Resume
          </div>

          <h1 className="mt-5 max-w-[560px] text-[38px] font-bold leading-[1.08] tracking-tight text-slate-950 sm:text-[46px]">
            How would you like
            <br />
            to{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent">
              create your resume?
            </span>
          </h1>

          <p className="mt-4 max-w-[460px] text-[15px] leading-7 text-slate-500">
            Choose an option below to get started. Our AI will guide you every
            step of the way.
          </p>
        </div>

        <ResumeIllustration />
      </section>

      {/* OPTION CARDS */}

      <section className="mt-7 grid gap-5 lg:grid-cols-2">
        {creationOptions.map((option) => {
          const Icon = option.icon;

          const isSelected = selectedOption === option.id;

          return (
            <div
              key={option.id}
              onClick={() => setSelectedOption(option.id)}
              className={`group relative flex min-h-[300px] cursor-pointer flex-col rounded-[24px] border bg-white p-5 transition-all duration-300 ${
                isSelected
                  ? "border-indigo-500 shadow-[0_18px_40px_rgba(99,102,241,0.12)]"
                  : "border-slate-200 shadow-sm hover:border-indigo-200 hover:shadow-[0_16px_35px_rgba(99,102,241,0.08)]"
              }`}
            >
              {/* TICK */}

              <div className="absolute right-5 top-5">
                {isSelected ? (
                  <HiCheckCircle className="text-[26px] text-indigo-600" />
                ) : (
                  <div className="h-6 w-6 rounded-full border-2 border-slate-300" />
                )}
              </div>

              {/* ICON */}

              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl text-[30px] ${
                  option.id === "linkedin"
                    ? "bg-[#0A66C2] text-white"
                    : "bg-gradient-to-br from-indigo-600 to-fuchsia-500 text-white"
                }`}
              >
                <Icon />
              </div>

              {/* TITLE */}

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <h2 className="text-[24px] font-bold tracking-tight text-slate-950">
                  {option.title}
                </h2>

                {option.badge && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-2.5 py-1 text-[11px] font-semibold text-violet-600">
                    <HiOutlineSparkles className="text-xs" />
                    {option.badge}
                  </span>
                )}
              </div>

              {/* DESC */}

              <p className="mt-3 max-w-md text-[14px] leading-6 text-slate-500">
                {option.description}
              </p>

              <div className="my-5 h-px bg-slate-200" />

              {/* FEATURES */}

              <div className="space-y-3 mb-2">
                {option.features.map((feature) => {
                  const FeatureIcon = feature.icon;

                  return (
                    <div
                      key={feature.text}
                      className="flex items-center gap-3 text-[13px] font-medium text-slate-600"
                    >
                      <span className="flex h-5 w-5 items-center justify-center rounded-md bg-violet-50 text-violet-600">
                        <FeatureIcon className="text-xs" />
                      </span>

                      {feature.text}
                    </div>
                  );
                })}
              </div>

              {/* BUTTON */}

              <button
                type="button"
                onClick={() => handleCreateButton(option.id)}
                className={`cursor-pointer mt-auto flex h-11 w-full items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold transition-all ${
                  isSelected
                    ? "bg-gradient-to-r from-indigo-600 to-fuchsia-500 text-white shadow-lg shadow-indigo-200"
                    : "border border-indigo-200 bg-white text-indigo-600 hover:bg-indigo-50"
                }`}
              >
                {option.button}

                <HiArrowRight className="text-lg transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          );
        })}
      </section>

      {/* SECURITY */}

      <section className="mt-6 rounded-[22px] border border-slate-200 bg-white px-5 py-4 shadow-sm">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-50 text-xl text-indigo-600">
              <HiOutlineShieldCheck />
            </div>

            <div>
              <h3 className="text-sm font-bold text-slate-950">
                Your data is safe with us
              </h3>

              <p className="mt-1 text-xs leading-5 text-slate-500">
                We use bank-level encryption to keep your information secure.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {securityPills.map((pill) => {
              const Icon = pill.icon;

              return (
                <div
                  key={pill.label}
                  className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${pill.bg} ${pill.color}`}
                >
                  <Icon className="text-sm" />

                  {pill.label}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

const ResumeIllustration = () => {
  return (
    <div className="relative hidden h-[240px] items-center justify-end lg:flex">
      {/* BG */}

      <div className="absolute inset-0 flex items-center justify-end">
        <div className="h-[220px] w-[320px] rounded-[32px] bg-gradient-to-br from-indigo-100/80 via-violet-50 to-white blur-[2px]" />
      </div>

      {/* DOTS */}

      <span className="absolute left-10 top-8 h-2 w-2 rounded-full bg-indigo-300" />

      <span className="absolute left-20 top-5 h-1.5 w-1.5 rounded-full bg-violet-300" />

      <span className="absolute bottom-8 left-14 h-2 w-2 rounded-full bg-indigo-200" />

      {/* CARD */}

      <div className="relative z-10 mr-5 w-[200px] rounded-[24px] border border-slate-200/80 bg-white p-4 shadow-[0_25px_50px_rgba(99,102,241,0.12)]">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100">
            <HiOutlineUser className="text-xl text-indigo-500" />
          </div>

          <div className="flex-1 space-y-2">
            <div className="h-2.5 w-20 rounded-full bg-indigo-500" />

            <div className="h-2 w-14 rounded-full bg-slate-200" />
          </div>
        </div>

        <div className="my-4 h-px bg-slate-100" />

        <div className="space-y-2">
          <div className="h-2 w-full rounded-full bg-slate-100" />

          <div className="h-2 w-5/6 rounded-full bg-slate-100" />

          <div className="h-2 w-4/6 rounded-full bg-slate-100" />
        </div>

        <div className="mt-4 space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-indigo-400" />

              <div
                className={`h-2 rounded-full bg-slate-100 ${
                  i === 1 ? "w-full" : i === 2 ? "w-4/5" : "w-3/5"
                }`}
              />
            </div>
          ))}
        </div>
      </div>

      {/* FLOATING ICON */}

      <div className="absolute bottom-8 right-1 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 text-xl text-white shadow-lg shadow-indigo-200">
        <HiOutlineSparkles />
      </div>
    </div>
  );
};

export default CreateResumeMain;
