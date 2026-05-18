import { useResume } from "../../../../context/ResumeContext";

import { HiMiniBriefcase, HiPlus, HiTrash } from "react-icons/hi2";

const ExperienceForm = () => {
  const { resumeData, setResumeData } = useResume();

  const experience = resumeData.experience;

  /* ADD EXPERIENCE */

  const handleAddExperience = () => {
    setResumeData((prev) => ({
      ...prev,

      experience: [
        ...prev.experience,

        {
          company: "",
          role: "",
          location: "",
          startDate: "",
          endDate: "",
          description: "",
        },
      ],
    }));
  };

  /* REMOVE EXPERIENCE */

  const handleRemoveExperience = (index) => {
    setResumeData((prev) => ({
      ...prev,

      experience: prev.experience.filter((_, i) => i !== index),
    }));
  };

  /* HANDLE CHANGE */

  const handleChange = (index, e) => {
    const { name, value } = e.target;

    const updatedExperience = [...experience];

    updatedExperience[index][name] = value;

    setResumeData((prev) => ({
      ...prev,

      experience: updatedExperience,
    }));
  };

  return (
    <div>
      {/* HEADER */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        {/* LEFT */}

        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-[10px] font-medium text-indigo-700">
            <HiMiniBriefcase className="text-xs" />
            Experience Section
          </div>

          <h2 className="mt-3 text-lg font-semibold tracking-tight text-slate-900 md:text-xl">
            Work Experience
          </h2>

          <p className="mt-1.5 text-xs leading-5 text-slate-500">
            Add your professional experience, achievements, and
            responsibilities.
          </p>
        </div>

        {/* ADD BUTTON */}

        <button
          onClick={handleAddExperience}
          className="
            inline-flex w-fit items-center gap-2
            rounded-xl bg-indigo-600
            px-3.5 py-2
            text-xs font-medium text-white
            shadow-md shadow-indigo-200
            transition-all duration-300 cursor-pointer
            hover:bg-indigo-700
          "
        >
          <HiPlus className="text-sm" />
          Add Experience
        </button>
      </div>

      {/* EMPTY STATE */}

      {experience.length === 0 && (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm">
            <HiMiniBriefcase className="text-xl text-slate-400" />
          </div>

          <h3 className="mt-4 text-sm font-semibold text-slate-800">
            No experience added yet
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            Add your work experience to strengthen your resume.
          </p>
        </div>
      )}

      {/* EXPERIENCE LIST */}

      <div className="mt-6 space-y-5">
        {experience.map((item, index) => (
          <div
            key={index}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            {/* TOP */}

            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Experience #{index + 1}
                </h3>

                <p className="mt-1 text-[11px] text-slate-500">
                  Add details about your role and achievements.
                </p>
              </div>

              {/* REMOVE */}

              <button
                onClick={() => handleRemoveExperience(index)}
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
              {/* ROLE */}

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">
                  Job Title
                </label>

                <input
                  type="text"
                  name="role"
                  value={item.role}
                  onChange={(e) => handleChange(index, e)}
                  placeholder="Frontend Developer"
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

              {/* COMPANY */}

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">
                  Company
                </label>

                <input
                  type="text"
                  name="company"
                  value={item.company}
                  onChange={(e) => handleChange(index, e)}
                  placeholder="Google"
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

              {/* LOCATION */}

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">
                  Location
                </label>

                <input
                  type="text"
                  name="location"
                  value={item.location}
                  onChange={(e) => handleChange(index, e)}
                  placeholder="Bengaluru, India"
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

              {/* START DATE */}

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">
                  Start Date
                </label>

                <input
                  type="month"
                  name="startDate"
                  value={item.startDate}
                  onChange={(e) => handleChange(index, e)}
                  className="
                    h-10 w-full rounded-xl
                    border border-slate-200
                    bg-white px-3.5
                    text-[13px] text-slate-700
                    outline-none transition-all duration-300
                    focus:border-indigo-500
                    focus:ring-4 focus:ring-indigo-100
                  "
                />
              </div>

              {/* END DATE */}

              <div className="md:col-span-2">
                <label className="mb-1.5 block text-xs font-medium text-slate-700">
                  End Date
                </label>

                <input
                  type="month"
                  name="endDate"
                  value={item.endDate}
                  onChange={(e) => handleChange(index, e)}
                  className="
                    h-10 w-full rounded-xl
                    border border-slate-200
                    bg-white px-3.5
                    text-[13px] text-slate-700
                    outline-none transition-all duration-300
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
                  placeholder="Describe your responsibilities, achievements, and impact..."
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
    </div>
  );
};

export default ExperienceForm;
``;
