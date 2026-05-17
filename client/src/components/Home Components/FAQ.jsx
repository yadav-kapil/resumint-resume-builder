import { useState } from "react"

import {
  FaBolt,
  FaHeadset,
  FaMagic,
  FaMinus,
  FaPlus,
  FaQuestion,
  FaShieldAlt,
  FaFileAlt,
  FaSyncAlt,
} from "react-icons/fa"

const faqData = [
  {
    icon: <FaShieldAlt />,
    question: "Is my resume ATS-friendly?",
    answer:
      "Yes! All templates and AI suggestions are designed to be ATS-friendly. We follow industry best practices to ensure your resume gets past ATS systems and noticed by recruiters.",
  },
  {
    icon: <FaMagic />,
    question: "How does the AI resume builder work?",
    answer:
      "Our AI analyzes your experience, skills, and career goals to generate optimized resume content, summaries, and bullet points instantly.",
  },
  {
    icon: <FaMagic />,
    question: "Can I edit my resume after generating it?",
    answer:
      "Absolutely. Every section is fully editable, customizable, and easy to update anytime.",
  },
  {
    icon: <FaFileAlt />,
    question: "Can I download my resume as a PDF?",
    answer:
      "Yes. You can export your resume as a high-quality PDF ready for job applications.",
  },
  {
    icon: <FaShieldAlt />,
    question: "Is my data secure and private?",
    answer:
      "Your data is encrypted and securely stored. We never share your information with third parties.",
  },
  {
    icon: <FaSyncAlt />,
    question: "Do you offer refunds?",
    answer:
      "Yes. We offer refunds according to our refund policy if you're not satisfied with the platform.",
  },
]

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section className="relative overflow-hidden py-14">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-[#fcfcff]" />

      {/* Glow */}
      <div className="absolute left-1/2 top-10 -z-10 h-[260px] w-[260px] -translate-x-1/2 rounded-full bg-violet-300/20 blur-3xl" />

      <div className="mx-auto max-w-5xl px-4 md:px-6">
        {/* Badge */}
        <div className="mb-4 flex justify-center">
          <div className="flex items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-violet-600 shadow-sm backdrop-blur">
            <FaQuestion size={10} />
            FAQS
          </div>
        </div>

        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-outfit text-3xl font-semibold leading-tight tracking-tight text-slate-900 md:text-4xl">
            Frequently
            <span className="bg-gradient-to-r from-indigo-600 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
              {" "}
              Asked Questions
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl font-inter text-sm leading-7 text-slate-600">
            Everything you need to know about Resumint AI Resume Builder.
          </p>
        </div>

        {/* Main Layout */}
        <div className="mx-auto mt-10 grid gap-4 lg:grid-cols-[260px_minmax(0,1fr)]">
          {/* Left Card */}
          <div className="relative overflow-hidden rounded-[20px] border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur-xl">
            {/* Glow */}
            <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-violet-200/30 blur-3xl" />

            {/* Icon */}
            <div className="flex justify-center">
              <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-violet-500 shadow-[0_16px_44px_-18px_rgba(124,58,237,0.5)]">
                <FaQuestion className="text-2xl text-white" />

                <div className="absolute -right-1 bottom-1 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md">
                  <div className="flex gap-1">
                    <span className="h-1 w-1 rounded-full bg-violet-400" />
                    <span className="h-1 w-1 rounded-full bg-violet-400" />
                    <span className="h-1 w-1 rounded-full bg-violet-400" />
                  </div>
                </div>
              </div>
            </div>

            {/* Text */}
            <div className="mt-5 text-center">
              <h3 className="text-lg font-semibold leading-tight text-slate-900">
                Still have questions?
              </h3>

              <h4 className="mt-1 bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text text-lg font-semibold text-transparent">
                We’re here to help!
              </h4>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                Can't find the answer you're looking for? Our support team is
                ready to assist you.
              </p>
            </div>

            {/* Button */}
            <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-500 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-violet-500/20 transition hover:opacity-90">
              <FaHeadset size={13} />
              Contact Support
            </button>

            {/* Footer */}
            <div className="mt-4 flex items-center justify-center gap-2 text-[11px] font-medium text-slate-500">
              <FaShieldAlt className="text-violet-500" />
              Trusted by 50K+ job seekers
            </div>
          </div>

          {/* FAQ */}
          <div className="space-y-3">
            {faqData.map((faq, index) => {
              const isOpen = openIndex === index

              return (
                <div
                  key={index}
                  className={`overflow-hidden rounded-[18px] border bg-white/80 backdrop-blur-xl transition-all duration-300 ${
                    isOpen
                      ? "border-violet-200 shadow-md shadow-violet-100/40"
                      : "border-slate-200"
                  }`}
                >
                  {/* Question */}
                  <button
                    onClick={() =>
                      setOpenIndex(isOpen ? null : index)
                    }
                    className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left md:px-5"
                  >
                    <div className="flex items-center gap-3">
                      {/* Icon */}
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm ${
                          isOpen
                            ? "bg-gradient-to-br from-indigo-600 to-violet-500 text-white"
                            : "bg-violet-100 text-violet-600"
                        }`}
                      >
                        {faq.icon}
                      </div>

                      {/* Question */}
                      <h3 className="text-sm font-normal leading-6 text-slate-900 md:text-[15px]">
                        {faq.question}
                      </h3>
                    </div>

                    {/* Toggle */}
                    <div className="shrink-0 text-violet-600">
                      {isOpen ? (
                        <FaMinus size={12} />
                      ) : (
                        <FaPlus size={12} />
                      )}
                    </div>
                  </button>

                  {/* Answer */}
                  <div
                    className={`grid transition-all duration-300 ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-4 pb-5 text-sm leading-7 text-slate-600 md:pl-[64px] md:pr-6">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mx-auto mt-8 overflow-hidden rounded-[20px] border border-slate-200 bg-white/80 p-4 shadow-sm backdrop-blur-xl md:p-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            {/* Left */}
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-500 text-white shadow-lg shadow-violet-500/20">
                <FaBolt size={14} />
              </div>

              <div>
                <h3 className="text-lg font-semibold leading-tight text-slate-900">
                  Ready to build your
                  <span className="bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text text-transparent">
                    {" "}
                    perfect resume?
                  </span>
                </h3>

                <p className="mt-1 text-sm text-slate-600">
                  Join thousands of job seekers landing their dream jobs.
                </p>
              </div>
            </div>

            {/* Button */}
            <button className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-500 px-4 py-2.5 text-sm font-medium text-white shadow-lg shadow-violet-500/20 transition hover:opacity-90">
              <FaMagic size={13} />
              Create My Resume
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQ