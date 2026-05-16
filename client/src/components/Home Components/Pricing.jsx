import { useState } from "react"
import { NavLink } from "react-router"
import {
  FaArrowRight,
  FaCheckCircle,
  FaCrown,
  FaGem,
  FaInfoCircle,
} from "react-icons/fa"

const plans = [
  {
    name: "Free",
    subtitle: "Perfect for getting started",
    prices: {
      monthly: "$0",
      yearly: "$0",
    },
    billed: {
      monthly: "No credit card required",
      yearly: "Free forever",
    },
    button: "Get Started Free",
    popular: false,
    features: [
      {
        name: "1 Resume",
        info: "Create and manage one active resume in your workspace.",
      },
      {
        name: "Basic Templates",
        info: "Access clean starter templates for standard job applications.",
      },
      {
        name: "Download in PDF",
        info: "Export your completed resume as a print-ready PDF.",
      },
      {
        name: "Standard Support",
        info: "Get help through the standard support queue.",
      },
    ],
  },
  {
    name: "Pro",
    subtitle: "Best for job seekers",
    prices: {
      monthly: "$9",
      yearly: "$7",
    },
    billed: {
      monthly: "Billed monthly",
      yearly: "Billed yearly $84",
    },
    button: "Start Pro Plan",
    popular: true,
    features: [
      {
        name: "Unlimited Resumes",
        info: "Create tailored versions for every role without hitting limits.",
      },
      {
        name: "All Premium Templates",
        info: "Unlock every polished template in the premium collection.",
      },
      {
        name: "AI Content Suggestions",
        info: "Improve bullets, summaries, and wording with AI-powered prompts.",
      },
      {
        name: "Cover Letter Builder",
        info: "Build matching cover letters from your resume details.",
      },
      {
        name: "ATS Score Checker",
        info: "Check how well your resume is likely to parse in ATS systems.",
      },
      {
        name: "Priority Support",
        info: "Move ahead in the support queue when you need assistance.",
      },
    ],
  },
  {
    name: "Premium",
    subtitle: "For serious professionals",
    prices: {
      monthly: "$19",
      yearly: "$15",
    },
    billed: {
      monthly: "Billed monthly",
      yearly: "Billed yearly $180",
    },
    button: "Start Premium Plan",
    popular: false,
    features: [
      {
        name: "Everything in Pro",
        info: "Includes every Pro feature plus premium career tools.",
      },
      {
        name: "AI Resume Review",
        info: "Receive deeper AI feedback on structure, clarity, and impact.",
      },
      {
        name: "Job Tracker",
        info: "Track applications, stages, notes, and follow-ups in one place.",
      },
      {
        name: "Interview Prep Guide",
        info: "Prepare for interviews with role-focused questions and guidance.",
      },
      {
        name: "Personalized Suggestions",
        info: "Get recommendations based on your target roles and experience.",
      },
      {
        name: "24/7 Priority Support",
        info: "Reach support faster whenever your job search needs momentum.",
      },
    ],
  },
]

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState("yearly")
  const [activePlan, setActivePlan] = useState(1)

  return (
    <section className="relative overflow-hidden px-4 py-16 sm:px-5">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-[#fcfcff]" />

      {/* Glow */}
      <div className="absolute left-1/2 top-10 -z-10 h-[320px] w-[320px] -translate-x-1/2 rounded-full bg-violet-300/20 blur-3xl" />

      {/* Side Waves */}
      <div className="absolute left-0 top-1/2 -z-10 h-[300px] w-[300px] -translate-y-1/2 rounded-full border border-violet-200/30 blur-2xl" />

      <div className="absolute right-0 top-1/2 -z-10 h-[300px] w-[300px] -translate-y-1/2 rounded-full border border-violet-200/30 blur-2xl" />

      <div className="mx-auto max-w-5xl">
        {/* Badge */}
        <div className="mb-5 flex justify-center">
          <div className="flex items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-3.5 py-1.5 text-[11px] font-semibold text-violet-600 shadow-sm backdrop-blur">
            <FaGem size={11} />
            Simple, Transparent Pricing
          </div>
        </div>

        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-5xl">
            Choose the plan that’s
            <br />

            <span className="bg-gradient-to-r from-indigo-600 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
              right for you
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-600 md:text-base">
            Start free and upgrade anytime. All plans include core features to
            help you build a job-winning resume.
          </p>
        </div>

        {/* Toggle */}
        <div className="mt-8 flex justify-center">
          <div className="flex rounded-full border border-slate-200 bg-white p-1 shadow-sm">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition sm:px-7 ${
                billingCycle === "monthly"
                  ? "bg-slate-900 text-white shadow-sm"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              Monthly
            </button>

            <button
              onClick={() => setBillingCycle("yearly")}
              className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition sm:px-7 ${
                billingCycle === "yearly"
                  ? "bg-slate-900 text-white shadow-sm"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              Yearly

              <span
                className={`rounded-full px-2 py-1 text-[11px] font-bold ${
                  billingCycle === "yearly"
                    ? "bg-white/15 text-white"
                    : "bg-emerald-100 text-emerald-600"
                }`}
              >
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div
          className="mt-12 grid gap-5 lg:grid-cols-3"
          onMouseLeave={() => setActivePlan(1)}
        >
          {plans.map((plan, index) => (
            <div
              key={index}
              onMouseEnter={() => setActivePlan(index)}
              className={`relative rounded-lg border bg-white/80 p-6 shadow-sm backdrop-blur-xl transition duration-300 hover:-translate-y-1 ${
                plan.popular
                  ? "border-violet-400 shadow-[0_20px_60px_-15px_rgba(124,58,237,0.25)]"
                  : "border-slate-200"
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute left-1/2 top-0 -translate-x-1/2">
                  <div className="rounded-b-lg bg-gradient-to-r from-indigo-600 to-violet-500 px-4 py-2 text-[11px] font-bold text-white shadow-lg">
                    Most Popular
                  </div>
                </div>
              )}

              {/* Glow */}
              {plan.popular && (
                <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-violet-300/20 blur-3xl" />
              )}

              {/* Top */}
              <div className={`${plan.popular ? "mt-5" : ""}`}>
                <h3 className="text-xl font-bold text-slate-900">
                  {plan.name}
                </h3>

                <p className="mt-1 text-sm text-slate-500">
                  {plan.subtitle}
                </p>
              </div>

              {/* Pricing */}
              <div className="mt-7">
                <div className="flex items-end gap-2">
                  <h1 className="text-5xl font-black tracking-tight text-slate-900">
                    {plan.prices[billingCycle]}
                  </h1>

                  <span className="mb-1.5 text-base font-medium text-slate-500">
                    /month
                  </span>
                </div>

                <p className="mt-2 text-sm font-medium text-slate-500">
                  {plan.billed[billingCycle]}
                </p>
              </div>

              {/* Divider */}
              <div className="my-7 h-px bg-slate-200" />

              {/* Features */}
              <div className="space-y-4">
                {plan.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <FaCheckCircle className="text-base text-violet-500" />

                      <span className="text-sm font-medium text-slate-700">
                        {feature.name}
                      </span>
                    </div>

                    <div className="group relative">
                      <button
                        type="button"
                        className="flex h-7 w-7 items-center justify-center rounded-full text-slate-300 transition hover:bg-violet-50 hover:text-violet-500 focus:outline-none focus:ring-2 focus:ring-violet-300"
                        aria-label={`More information about ${feature.name}`}
                      >
                        <FaInfoCircle className="text-sm" />
                      </button>

                      <div className="pointer-events-none absolute bottom-full right-0 z-20 mb-3 w-52 translate-y-1 rounded-lg border border-violet-100 bg-white px-3.5 py-3 text-xs font-medium leading-5 text-slate-600 opacity-0 shadow-xl shadow-violet-200/40 transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
                        {feature.info}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Button */}
              <button
                className={`mt-8 flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3.5 text-sm font-semibold transition ${
                  activePlan === index
                    ? "bg-gradient-to-r from-indigo-600 to-violet-500 text-white shadow-lg shadow-violet-500/20 hover:opacity-90"
                    : "border border-violet-300 bg-white text-violet-600 hover:bg-violet-50"
                }`}
              >
                {activePlan === index && <FaCrown size={13} />}
                {plan.button}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-9 flex justify-center">
          <NavLink
            to="/pricing"
            className="flex items-center justify-center gap-2 rounded-lg border border-violet-200 bg-white px-5 py-3 text-sm font-semibold text-violet-600 shadow-sm transition hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700"
          >
            View in detail
            <FaArrowRight size={13} />
          </NavLink>
        </div>
      </div>
    </section>
  )
}

export default Pricing
