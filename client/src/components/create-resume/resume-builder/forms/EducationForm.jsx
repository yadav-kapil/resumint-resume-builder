import { useResume } from "../../../../context/ResumeContext";

import {
  HiAcademicCap,
  HiPlus,
  HiTrash,
} from "react-icons/hi2";

const EducationForm = () => {
  const {
    resumeData,
    setResumeData,
  } = useResume();

  const education =
    resumeData.education;

  /* ADD EDUCATION */

  const handleAddEducation = () => {
    setResumeData((prev) => ({
      ...prev,

      education: [
        ...prev.education,

        {
          institution: "",
          degree: "",
          field: "",
          location: "",
          startDate: "",
          endDate: "",
          grade: "",
          description: "",
        },
      ],
    }));
  };

  /* REMOVE EDUCATION */

  const handleRemoveEducation = (
    index
  ) => {
    setResumeData((prev) => ({
      ...prev,

      education:
        prev.education.filter(
          (_, i) => i !== index
        ),
    }));
  };

  /* HANDLE CHANGE */

  const handleChange = (
    index,
    e
  ) => {
    const { name, value } = e.target;

    const updatedEducation = [
      ...education,
    ];

    updatedEducation[index][name] =
      value;

    setResumeData((prev) => ({
      ...prev,

      education: updatedEducation,
    }));
  };

  return (
    <div>
      
      {/* HEADER */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        
        {/* LEFT */}

        <div>
          
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-[10px] font-medium text-indigo-700">
            
            <HiAcademicCap className="text-xs" />

            Education Section
          </div>

          <h2 className="mt-3 text-lg font-semibold tracking-tight text-slate-900 md:text-xl">
            Education
          </h2>

          <p className="mt-1.5 text-xs leading-5 text-slate-500">
            Add your academic background,
            qualifications, and achievements.
          </p>
        </div>

        {/* ADD BUTTON */}

        <button
          onClick={handleAddEducation}
          className="
            inline-flex items-center gap-2
            rounded-xl bg-indigo-600
            px-3.5 py-2
            text-xs font-medium text-white
            shadow-md shadow-indigo-200
            transition-all duration-300
            hover:bg-indigo-700
          "
        >
          <HiPlus className="text-sm" />

          Add Education
        </button>
      </div>

      {/* EMPTY STATE */}

      {education.length === 0 && (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-10 text-center">
          
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm">
            
            <HiAcademicCap className="text-xl text-slate-400" />
          </div>

          <h3 className="mt-4 text-sm font-semibold text-slate-800">
            No education added yet
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            Add your academic qualifications
            and certifications.
          </p>
        </div>
      )}

      {/* EDUCATION LIST */}

      <div className="mt-6 space-y-5">
        
        {education.map((item, index) => (
          <div
            key={index}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
          >
            
            {/* TOP */}

            <div className="flex items-start justify-between">
              
              <div>
                
                <h3 className="text-sm font-semibold text-slate-900">
                  Education #{index + 1}
                </h3>

                <p className="mt-1 text-[11px] text-slate-500">
                  Add your degree, institution,
                  and academic details.
                </p>
              </div>

              {/* REMOVE */}

              <button
                onClick={() =>
                  handleRemoveEducation(
                    index
                  )
                }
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
              
              {/* INSTITUTION */}

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">
                  Institution
                </label>

                <input
                  type="text"
                  name="institution"
                  value={item.institution}
                  onChange={(e) =>
                    handleChange(index, e)
                  }
                  placeholder="Harvard University"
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

              {/* DEGREE */}

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">
                  Degree
                </label>

                <input
                  type="text"
                  name="degree"
                  value={item.degree}
                  onChange={(e) =>
                    handleChange(index, e)
                  }
                  placeholder="Bachelor of Technology"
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

              {/* FIELD */}

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">
                  Field of Study
                </label>

                <input
                  type="text"
                  name="field"
                  value={item.field}
                  onChange={(e) =>
                    handleChange(index, e)
                  }
                  placeholder="Computer Science"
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
                  onChange={(e) =>
                    handleChange(index, e)
                  }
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
                  onChange={(e) =>
                    handleChange(index, e)
                  }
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

              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-700">
                  End Date
                </label>

                <input
                  type="month"
                  name="endDate"
                  value={item.endDate}
                  onChange={(e) =>
                    handleChange(index, e)
                  }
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

              {/* GRADE */}

              <div className="md:col-span-2">
                <label className="mb-1.5 block text-xs font-medium text-slate-700">
                  CGPA / Grade
                </label>

                <input
                  type="text"
                  name="grade"
                  value={item.grade}
                  onChange={(e) =>
                    handleChange(index, e)
                  }
                  placeholder="8.7 CGPA"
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
                  onChange={(e) =>
                    handleChange(index, e)
                  }
                  placeholder="Add achievements, coursework, certifications, or academic highlights..."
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

export default EducationForm;