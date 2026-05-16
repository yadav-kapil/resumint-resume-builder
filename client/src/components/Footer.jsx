import {
  FaTwitter,
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaPaperPlane,
  FaShieldAlt,
  FaMagic,
  FaUsers,
  FaFileAlt,
} from "react-icons/fa"

const Footer = () => {
  return (
    <footer className="relative w-full overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-[#fcfcff]" />

      <div className="overflow-hidden bg-white/80 backdrop-blur-xl">
        {/* Top */}
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 px-8 py-10 md:px-8 lg:flex-row lg:gap-12">
          {/* Brand */}
          <div className="flex flex-col lg:flex-1">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-500 text-white shadow-lg shadow-violet-500/20">
                <FaFileAlt size={18} />
              </div>

              <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                  Resumint
                </h2>

                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">
                  AI Resume Builder
                </p>
              </div>
            </div>

            {/* Description */}
            <p className="mt-5 max-w-sm text-[13px] leading-6 text-slate-600">
              AI-powered resume builder that helps you create ATS-optimized
              resumes and cover letters in minutes.
            </p>

            {/* Features */}
            <div className="mt-6 grid gap-3">
              <div className="flex items-center gap-3 text-[13px] font-medium text-slate-700">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-100 text-violet-600">
                  <FaShieldAlt size={12} />
                </div>

                ATS Optimized
              </div>

              <div className="flex items-center gap-3 text-[13px] font-medium text-slate-700">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-100 text-violet-600">
                  <FaMagic size={12} />
                </div>

                AI-Powered Content
              </div>

              <div className="flex items-center gap-3 text-[13px] font-medium text-slate-700">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-100 text-violet-600">
                  <FaUsers size={12} />
                </div>

                Trusted by 50K+ Users
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="flex justify-between md:justify-around gap-12 sm:gap-16 lg:flex-[1.2]">
            {/* Product */}
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Product
              </h3>

              <div className="mt-2 h-1 w-8 rounded-full bg-gradient-to-r from-indigo-600 to-violet-500" />

              <ul className="mt-5 space-y-3">
                {[
                  "AI Resume Builder",
                  "Cover Letter Builder",
                  "Resume Templates",
                  "AI Resume Review",
                  "Pricing",
                ].map((item) => (
                  <li
                    key={item}
                    className="cursor-pointer text-[13px] font-medium text-slate-600 transition hover:text-violet-600"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Resources
              </h3>

              <div className="mt-2 h-1 w-8 rounded-full bg-gradient-to-r from-indigo-600 to-violet-500" />

              <ul className="mt-5 space-y-3">
                {[
                  "Resume Examples",
                  "Career Guide",
                  "Interview Tips",
                  "ATS Scanner",
                  "Help Center",
                ].map((item) => (
                  <li
                    key={item}
                    className="cursor-pointer text-[13px] font-medium text-slate-600 transition hover:text-violet-600"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:flex-1">
            <h3 className="text-sm font-semibold text-slate-900">
              Stay in the loop
            </h3>

            <div className="mt-2 h-1 w-8 rounded-full bg-gradient-to-r from-indigo-600 to-violet-500" />

            <p className="mt-5 text-[13px] leading-6 text-slate-600">
              Get updates, resume tips, and exclusive offers delivered to your
              inbox.
            </p>

            {/* Input */}
            <div className="mt-5 flex overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-transparent px-4 py-3 text-[13px] outline-none"
              />

              <button className="flex items-center justify-center bg-gradient-to-r from-indigo-600 to-violet-500 px-4 text-white">
                <FaPaperPlane size={12} />
              </button>
            </div>

            <p className="mt-3 text-[11px] text-slate-500">
              We respect your privacy. Unsubscribe anytime.
            </p>

            {/* Socials */}
            <div className="mt-6 flex gap-2.5">
              {[
                <FaTwitter />,
                <FaLinkedinIn />,
                <FaFacebookF />,
                <FaInstagram />,
              ].map((icon, index) => (
                <button
                  key={index}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-xs text-slate-600 transition hover:border-violet-300 hover:text-violet-600"
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="relative overflow-hidden border-t border-slate-200 bg-gradient-to-r from-[#0B1023] via-[#101935] to-[#0B1023]">
          {/* Glow */}
          <div className="absolute left-1/2 top-0 h-24 w-64 -translate-x-1/2 rounded-full bg-violet-500/20 blur-3xl" />

          <div className="relative mx-auto flex max-w-6xl flex-col gap-4 px-5 py-5 md:px-8 lg:flex-row lg:items-center lg:justify-between">
            {/* Copyright */}
            <p className="text-center text-[12px] text-slate-400 lg:text-left">
              © 2026 All rights reserved.
            </p>

            {/* Security */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-[12px] text-slate-300">
              <div className="flex items-center gap-2">
                <FaShieldAlt
                  size={11}
                  className="text-violet-400"
                />
                SSL Secured
              </div>

              <div className="hidden h-3 w-px bg-slate-600 lg:block" />

              <div className="flex items-center gap-2">
                <FaShieldAlt
                  size={11}
                  className="text-violet-400"
                />
                GDPR Compliant
              </div>

              <div className="hidden h-3 w-px bg-slate-600 lg:block" />

              <div className="flex items-center gap-2">
                <FaShieldAlt
                  size={11}
                  className="text-violet-400"
                />
                100% Secure
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer