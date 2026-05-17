import {
  HiOutlineArrowRight,
  HiOutlineDocumentAdd,
  HiOutlineDocumentText,
  HiOutlineShieldCheck,
  HiOutlineSparkles,
  HiOutlineTemplate,
  HiOutlineUpload,
} from "react-icons/hi";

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
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="grid gap-6 bg-gradient-to-r from-white via-indigo-50 to-violet-100 p-6 md:grid-cols-[1fr_340px] md:p-8">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950 md:text-3xl">
              Welcome back, Aman!
            </h2>

            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-indigo-600 md:text-3xl">
              Let AI craft your next opportunity.
            </h3>

            <p className="mt-5 max-w-xl leading-7 text-slate-600">
              Demo dashboard section. Later this area can show real resume
              stats, AI suggestions, and quick actions.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button className="rounded-lg bg-gradient-to-r from-indigo-600 to-violet-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200">
                Create Resume
              </button>
              <button className="rounded-lg border border-indigo-200 bg-white px-5 py-3 text-sm font-semibold text-indigo-600">
                Improve ATS Score
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm">
            <p className="text-sm font-semibold text-slate-950">
              Your Resume Score
            </p>

            <div className="mt-6 flex items-center gap-5">
              <div className="flex h-28 w-28 items-center justify-center rounded-full border-[10px] border-indigo-500 text-4xl font-semibold text-indigo-600">
                86
              </div>

              <div className="space-y-3 text-sm text-slate-600">
                <p>Content 90/100</p>
                <p>Structure 85/100</p>
                <p>Keywords 82/100</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {quickActions.map((action) => {
          const Icon = action.icon;

          return (
            <div
              key={action.title}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-500 text-2xl text-white">
                  <Icon />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-950">
                    {action.title}
                  </h3>
                  <p className="mt-1 text-sm leading-5 text-slate-500">
                    {action.description}
                  </p>
                </div>
              </div>

              <HiOutlineArrowRight className="shrink-0 text-xl text-slate-400" />
            </div>
          );
        })}
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-700">{stat.label}</p>
              <HiOutlineDocumentText className="text-xl text-indigo-500" />
            </div>

            <h3 className="mt-5 text-3xl font-semibold text-slate-950">
              {stat.value}
            </h3>
            <p className="mt-4 text-sm text-slate-500">
              <span className="font-semibold text-emerald-500">
                Up {stat.change}
              </span>{" "}
              vs last month
            </p>
          </div>
        ))}
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="font-semibold text-slate-950">Recent Resumes</h3>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Demo table area for saved resumes, templates, ATS score, and
            actions.
          </p>
        </div>

        <div className="rounded-xl border border-indigo-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <HiOutlineSparkles className="text-xl text-indigo-600" />
            <h3 className="font-semibold text-slate-950">AI Assistant</h3>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Demo suggestions panel for resume improvements.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
