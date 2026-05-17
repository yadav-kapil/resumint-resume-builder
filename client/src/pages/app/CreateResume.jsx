import { useState } from "react";
import { FaLinkedinIn } from "react-icons/fa";
import {
  HiArrowRight,
  HiCheckCircle,
  HiOutlineBadgeCheck,
  HiOutlineBriefcase,
  HiOutlineClipboardCheck,
  HiOutlineLockClosed,
  HiOutlinePencilAlt,
  HiOutlineShieldCheck,
  HiOutlineSparkles,
} from "react-icons/hi";

const creationOptions = [
  {
    id: "scratch",
    title: "Start from Scratch",
    description:
      "Build your resume step-by-step with the help of AI suggestions tailored to your profile.",
    badge: "Recommended",
    icon: HiOutlineSparkles,
    button: "Start from Scratch",
    features: [
      {
        icon: HiOutlineSparkles,
        text: "AI-powered content suggestions",
      },
      {
        icon: HiOutlineBadgeCheck,
        text: "ATS-optimized recommendations",
      },
      {
        icon: HiOutlinePencilAlt,
        text: "Customize every section",
      },
    ],
  },
  {
    id: "linkedin",
    title: "Import from LinkedIn",
    description:
      "Import your LinkedIn profile and let AI generate a professional resume for you.",
    icon: FaLinkedinIn,
    button: "Import from LinkedIn",
    features: [
      {
        icon: HiOutlineBriefcase,
        text: "Auto-fill your work experience",
      },
      {
        icon: HiOutlineSparkles,
        text: "Keep your profile up to date",
      },
      {
        icon: HiOutlineClipboardCheck,
        text: "Save time and get started faster",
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

const CreateResume = () => {
  const [selectedOption, setSelectedOption] = useState("scratch");

  return (
    <div className="mx-auto w-full max-w-[1180px] pt-7">
      <section className="grid min-h-[270px] items-center gap-8 lg:grid-cols-[minmax(0,1fr)_420px]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-lg border border-indigo-100 bg-white px-3.5 py-2 text-sm font-semibold text-indigo-600 shadow-sm shadow-indigo-100/60">
            <HiOutlineSparkles className="text-base" />
            Create New Resume
          </div>

          <h1 className="mt-6 max-w-[590px] text-4xl font-bold leading-[1.16] text-slate-950 sm:text-5xl">
            How would you like
            <br />
            to{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent">
              create your resume?
            </span>
          </h1>

          <p className="mt-5 max-w-[470px] text-base leading-7 text-slate-500">
            Choose an option below to get started. Our AI will guide you every
            step of the way.
          </p>
        </div>

        <ResumeIllustration />
      </section>

      <section className="mt-8 grid gap-8 lg:grid-cols-2">
        {creationOptions.map((option) => (
          <CreationOptionCard
            key={option.id}
            option={option}
            isSelected={selectedOption === option.id}
            onSelect={() => setSelectedOption(option.id)}
          />
        ))}
      </section>

      <SecurityPanel />
    </div>
  );
};

const CreationOptionCard = ({ option, isSelected, onSelect }) => {
  const Icon = option.icon;

  return (
    <article
      onClick={onSelect}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect();
        }
      }}
      className={`group relative flex min-h-[365px] cursor-pointer flex-col rounded-2xl border-2 bg-white p-6 outline-none transition duration-300 sm:p-8 ${
        isSelected
          ? "border-indigo-600 shadow-[0_18px_45px_rgba(99,102,241,0.12)]"
          : "border-slate-200 shadow-sm hover:border-indigo-200 hover:shadow-[0_18px_45px_rgba(99,102,241,0.10)]"
      }`}
    >
      <div className="absolute right-6 top-6">
        {isSelected ? (
          <HiCheckCircle className="text-3xl text-indigo-600" />
        ) : (
          <div className="h-7 w-7 rounded-full border-2 border-slate-300" />
        )}
      </div>

      <div
        className={`flex h-16 w-16 items-center justify-center rounded-2xl text-4xl shadow-lg ${
          option.id === "linkedin"
            ? "bg-[#0A66C2] text-white shadow-blue-100"
            : "bg-gradient-to-br from-indigo-600 to-fuchsia-500 text-white shadow-indigo-200"
        }`}
      >
        <Icon />
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <h2 className="text-2xl font-bold leading-8 text-slate-950">
          {option.title}
        </h2>

        {option.badge && (
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-violet-50 px-2.5 py-1.5 text-xs font-semibold text-violet-600">
            <HiOutlineSparkles className="text-sm" />
            {option.badge}
          </span>
        )}
      </div>

      <p className="mt-4 max-w-md text-[15px] leading-7 text-slate-500">
        {option.description}
      </p>

      <div className="my-6 h-px bg-slate-200" />

      <div className="space-y-3">
        {option.features.map((feature) => {
          const FeatureIcon = feature.icon;

          return (
            <div
              key={feature.text}
              className="flex items-center gap-3 text-sm font-medium leading-5 text-slate-600"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-violet-50 text-violet-600">
                <FeatureIcon className="text-sm" />
              </span>
              {feature.text}
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onSelect();
        }}
        className={`mt-auto flex min-h-12 w-full items-center justify-center gap-3 rounded-lg px-5 py-3 text-base font-semibold transition ${
          isSelected
            ? "bg-gradient-to-r from-indigo-600 to-fuchsia-500 text-white shadow-lg shadow-indigo-200 hover:opacity-90"
            : "border border-indigo-200 bg-white text-indigo-600 hover:bg-indigo-50"
        }`}
      >
        {option.button}
        <HiArrowRight className="text-2xl transition group-hover:translate-x-1" />
      </button>
    </article>
  );
};

const SecurityPanel = () => {
  return (
    <section className="mt-8 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-violet-50 text-2xl text-indigo-600">
            <HiOutlineShieldCheck />
          </div>

          <div>
            <h3 className="text-base font-bold text-slate-950">
              Your data is safe with us
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-500">
              We use bank-level encryption to keep your information private and
              secure.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {securityPills.map((pill) => {
            const Icon = pill.icon;

            return (
              <div
                key={pill.label}
                className={`inline-flex min-w-[110px] items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${pill.bg} ${pill.color}`}
              >
                <Icon className="text-lg" />
                {pill.label}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const ResumeIllustration = () => {
  return (
    <div className="relative hidden h-[270px] items-center justify-center lg:flex">
      <div className="absolute right-8 top-12 h-52 w-52 rounded-full bg-gradient-to-br from-indigo-200 via-violet-100 to-white" />

      <HiOutlineSparkles className="absolute left-8 top-20 text-3xl text-violet-200" />
      <HiOutlineSparkles className="absolute bottom-10 left-14 text-4xl text-violet-200" />
      <HiOutlineSparkles className="absolute bottom-16 right-0 text-3xl text-violet-200" />

      <div className="relative z-10 w-52 rounded-2xl border border-slate-200 bg-white p-5 shadow-xl shadow-indigo-100/80">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-violet-100">
            <div className="h-8 w-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-400" />
          </div>
          <div className="flex-1 space-y-3">
            <div className="h-2.5 w-20 rounded-full bg-indigo-500" />
            <div className="h-2.5 w-14 rounded-full bg-slate-200" />
          </div>
        </div>

        <div className="mt-6 space-y-3">
          <div className="h-2.5 rounded-full bg-slate-100" />
          <div className="h-2.5 rounded-full bg-slate-100" />
          <div className="h-2.5 w-4/5 rounded-full bg-slate-100" />
        </div>

        <div className="mt-6 space-y-3">
          {[1, 2, 3].map((item) => (
            <div key={item} className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-indigo-500" />
              <div className="h-2.5 flex-1 rounded-full bg-slate-100" />
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-20 -ml-5 flex h-24 w-24 items-center justify-center rounded-full border border-slate-100 bg-white text-5xl text-indigo-600 shadow-xl shadow-indigo-100">
        <HiOutlineSparkles />
      </div>
    </div>
  );
};

export default CreateResume;
