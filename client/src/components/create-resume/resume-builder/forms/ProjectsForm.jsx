import { useResume } from "../../../../context/ResumeContext";

import { HiCodeBracket, HiPlus, HiTrash } from "react-icons/hi2";

const ProjectsForm = () => {
  const { resumeData, setResumeData } = useResume();

  const projects = resumeData.projects;

  /* ADD PROJECT */

  const handleAddProject = () => {
    setResumeData((prev) => ({
      ...prev,

      projects: [
        ...prev.projects,

        {
          title: "",
          techStack: [],
          liveLink: "",
          githubLink: "",
          description: "",
        },
      ],
    }));
  };

  /* REMOVE PROJECT */

  const handleRemoveProject = (index) => {
    setResumeData((prev) => ({
      ...prev,

      projects: prev.projects.filter((_, i) => i !== index),
    }));
  };

  /* HANDLE CHANGE */

  const handleChange = (index, e) => {
    const { name, value } = e.target;

    const updatedProjects = [...projects];

    if (name === "techStack") {
      updatedProjects[index][name] = value
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
    } else {
      updatedProjects[index][name] = value;
    }

    setResumeData((prev) => ({
      ...prev,

      projects: updatedProjects,
    }));
  };

  return (
    <>
      {/* HEADER */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        
        {/* LEFT */}

        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-[10px] font-medium text-indigo-700">
            <HiCodeBracket className="text-xs" />
            Projects Section
          </div>

          <h2 className="mt-3 text-lg font-semibold tracking-tight text-slate-900 md:text-xl">
            Projects
          </h2>

          <p className="mt-1.5 text-xs leading-5 text-slate-500">
            Showcase your best projects, technical skills, and achievements.
          </p>
        </div>

        {/* ADD BUTTON */}

        <button
          onClick={handleAddProject}
          className="
          inline-flex w-fit items-center gap-2
          whitespace-nowrap
          rounded-xl bg-indigo-600
          px-3.5 py-2
          text-xs font-medium text-white
          shadow-md shadow-indigo-200
          transition-all duration-300
          hover:bg-indigo-700
    "
        >
          <HiPlus className="text-sm" />
          Add Project
        </button>
      </div>

      {/* EMPTY STATE */}

      {projects.length === 0 && (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm">
            <HiCodeBracket className="text-xl text-slate-400" />
          </div>

          <h3 className="mt-4 text-sm font-semibold text-slate-800">
            No projects added yet
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            Add your best projects to strengthen your resume.
          </p>
        </div>
      )}

      {/* PROJECTS LIST */}

      <div className="mt-6 space-y-5">
        {projects.map((item, index) => (
          <div
            key={index}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            {/* TOP */}

            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Project #{index + 1}
                </h3>

                <p className="mt-1 text-[11px] text-slate-500">
                  Add project details, technologies, and links.
                </p>
              </div>

              {/* REMOVE */}

              <button
                onClick={() => handleRemoveProject(index)}
                className="
                  flex h-8 w-8 items-center justify-center
                  rounded-lg border border-slate-200
                  text-slate-500 transition-all duration-300
                  hover:border-red-200
                  hover:bg-red-50
                  hover:text-red-500
                "
              >
                <HiTrash className="text-sm" />
              </button>
            </div>

            {/* FORM */}

            <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
              {/* TITLE */}

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">
                  Project Title
                </label>

                <input
                  type="text"
                  name="title"
                  value={item.title}
                  onChange={(e) => handleChange(index, e)}
                  placeholder="AI Resume Builder"
                  className="
                    h-10 w-full rounded-xl
                    border border-slate-200
                    bg-white px-3.5
                    text-[13px] text-slate-700
                    outline-none transition-all duration-300
                    placeholder:text-slate-400
                    focus:border-indigo-500
                    focus:ring-4 focus:ring-indigo-100
                  "
                />
              </div>

              {/* TECH STACK */}

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">
                  Tech Stack
                </label>

                <input
                  type="text"
                  name="techStack"
                  value={item.techStack.join(", ")}
                  onChange={(e) => handleChange(index, e)}
                  placeholder="React, Node.js, Tailwind CSS"
                  className="
                    h-10 w-full rounded-xl
                    border border-slate-200
                    bg-white px-3.5
                    text-[13px] text-slate-700
                    outline-none transition-all duration-300
                    placeholder:text-slate-400
                    focus:border-indigo-500
                    focus:ring-4 focus:ring-indigo-100
                  "
                />
              </div>

              {/* LIVE LINK */}

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">
                  Live Link
                </label>

                <input
                  type="text"
                  name="liveLink"
                  value={item.liveLink}
                  onChange={(e) => handleChange(index, e)}
                  placeholder="https://project.com"
                  className="
                    h-10 w-full rounded-xl
                    border border-slate-200
                    bg-white px-3.5
                    text-[13px] text-slate-700
                    outline-none transition-all duration-300
                    placeholder:text-slate-400
                    focus:border-indigo-500
                    focus:ring-4 focus:ring-indigo-100
                  "
                />
              </div>

              {/* GITHUB */}

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">
                  GitHub Link
                </label>

                <input
                  type="text"
                  name="githubLink"
                  value={item.githubLink}
                  onChange={(e) => handleChange(index, e)}
                  placeholder="https://github.com/username/project"
                  className="
                    h-10 w-full rounded-xl
                    border border-slate-200
                    bg-white px-3.5
                    text-[13px] text-slate-700
                    outline-none transition-all duration-300
                    placeholder:text-slate-400
                    focus:border-indigo-500
                    focus:ring-4 focus:ring-indigo-100
                  "
                />
              </div>

              {/* DESCRIPTION */}

              <div className="md:col-span-2">
                <label className="mb-1.5 block text-xs font-medium text-slate-700">
                  Description
                </label>

                <textarea
                  rows={5}
                  name="description"
                  value={item.description}
                  onChange={(e) => handleChange(index, e)}
                  placeholder="Describe the project, features, technologies used, and impact..."
                  className="
                    w-full resize-none rounded-2xl
                    border border-slate-200
                    bg-white px-4 py-3
                    text-[13px] leading-6 text-slate-700
                    outline-none transition-all duration-300
                    placeholder:text-slate-400
                    focus:border-indigo-500
                    focus:ring-4 focus:ring-indigo-100
                  "
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default ProjectsForm;
