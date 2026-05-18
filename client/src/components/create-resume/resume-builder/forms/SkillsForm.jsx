import { useState } from "react";

import { useResume } from "../../../../context/ResumeContext";

import { HiMiniSparkles, HiPlus, HiXMark } from "react-icons/hi2";

const skillSuggestions = [
  "React",
  "JavaScript",
  "Node.js",
  "Tailwind CSS",
  "MongoDB",
  "Python",
  "Docker",
  "AWS",
  "Git",
  "TypeScript",
];

const normalizeCategorizedSkills = (categorizedSkills) =>
  Array.isArray(categorizedSkills)
    ? categorizedSkills.map((item) => ({
        title: item.title || item.category || "",
        skills: Array.isArray(item.skills)
          ? item.skills
          : Array.isArray(item.items)
          ? item.items
          : [],
      }))
    : [];

const SkillsForm = () => {
  const { resumeData, setResumeData, skillsCategory, setSkillsCategory } =
    useResume();

  /* INPUTS */

  const [skillInput, setSkillInput] = useState("");

  const [categoryInput, setCategoryInput] = useState("");

  const [categorySkillInputs, setCategorySkillInputs] = useState({});

  /* DATA */

  const simpleSkills = Array.isArray(resumeData.skills.simple)
    ? resumeData.skills.simple
    : [];

  const categorizedSkills = normalizeCategorizedSkills(
    resumeData.skills.categorized,
  );

  /* ----------------------------- */
  /* SIMPLE SKILLS */
  /* ----------------------------- */

  const handleAddSimpleSkill = (skill) => {
    const trimmedSkill = skill.trim();

    if (!trimmedSkill || simpleSkills.includes(trimmedSkill)) return;

    setResumeData((prev) => ({
      ...prev,

      skills: {
        ...prev.skills,

        simple: [...prev.skills.simple, trimmedSkill],
      },
    }));

    setSkillInput("");
  };

  const handleRemoveSimpleSkill = (skillToRemove) => {
    setResumeData((prev) => ({
      ...prev,

      skills: {
        ...prev.skills,

        simple: prev.skills.simple.filter((skill) => skill !== skillToRemove),
      },
    }));
  };

  /* ----------------------------- */
  /* CATEGORY */
  /* ----------------------------- */

  const handleAddCategory = () => {
    const trimmedCategory = categoryInput.trim();

    if (
      !trimmedCategory ||
      categorizedSkills.some(
        (item) => item.title.toLowerCase() === trimmedCategory.toLowerCase(),
      )
    )
      return;

    setResumeData((prev) => ({
      ...prev,

      skills: {
        ...prev.skills,

        categorized: [
          ...normalizeCategorizedSkills(prev.skills.categorized),

          {
            title: trimmedCategory,

            skills: [],
          },
        ],
      },
    }));

    setCategoryInput("");
  };

  const handleRemoveCategory = (categoryIndex) => {
    setResumeData((prev) => ({
      ...prev,

      skills: {
        ...prev.skills,

        categorized: normalizeCategorizedSkills(prev.skills.categorized).filter(
          (_, i) => i !== categoryIndex,
        ),
      },
    }));
  };

  /* ----------------------------- */
  /* CATEGORY SKILLS */
  /* ----------------------------- */

  const handleAddCategorySkill = (categoryIndex) => {
    const currentInput = categorySkillInputs[categoryIndex] || "";

    const trimmedSkill = currentInput.trim();

    if (!trimmedSkill) return;

    const category = categorizedSkills[categoryIndex];

    if (!category || category.skills.includes(trimmedSkill)) return;

    const updatedCategorized = categorizedSkills.map((item, index) =>
      index === categoryIndex
        ? {
            ...item,
            skills: [...item.skills, trimmedSkill],
          }
        : item,
    );

    setResumeData((prev) => ({
      ...prev,

      skills: {
        ...prev.skills,

        categorized: updatedCategorized,
      },
    }));

    setCategorySkillInputs((prev) => ({
      ...prev,

      [categoryIndex]: "",
    }));
  };

  const handleRemoveCategorySkill = (categoryIndex, skillToRemove) => {
    const updatedCategorized = categorizedSkills.map((item, index) =>
      index === categoryIndex
        ? {
            ...item,
            skills: item.skills.filter((skill) => skill !== skillToRemove),
          }
        : item,
    );

    setResumeData((prev) => ({
      ...prev,

      skills: {
        ...prev.skills,

        categorized: updatedCategorized,
      },
    }));
  };

  /* ----------------------------- */
  /* TOGGLE */
  /* ----------------------------- */

  const handleToggle = () => {
    /* SIMPLE → CATEGORY */

    if (!skillsCategory) {
      setResumeData((prev) => ({
        ...prev,

        skills: {
          ...prev.skills,

          simple: [],
        },
      }));
    } else {
      /* CATEGORY → SIMPLE */
      setResumeData((prev) => ({
        ...prev,

        skills: {
          ...prev.skills,

          categorized: [],
        },
      }));
    }

    setSkillsCategory((prev) => !prev);
  };

  return (
    <div>
      {/* HEADER */}

      <div>
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-1 text-[10px] font-medium text-indigo-700">
          <HiMiniSparkles className="text-xs" />
          Skills Section
        </div>

        <h2 className="mt-3 text-lg font-semibold tracking-tight text-slate-900 md:text-xl">
          Skills
        </h2>

        <p className="mt-1.5 text-xs leading-5 text-slate-500">
          Showcase your technical, professional, and domain expertise.
        </p>
      </div>

      {/* TOGGLE */}

      <div className="mt-5 flex items-center justify-between rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white px-4 py-3">
        <div>
          <h3 className="text-xs font-semibold text-slate-800">
            Skills Layout
          </h3>

          <p className="mt-1 text-[11px] text-slate-500">
            Choose how skills appear in your resume.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-[11px] font-medium text-slate-500">
            {skillsCategory ? "Category Wise" : "Simple"}
          </span>

          <button
            onClick={handleToggle}
            className={`
              relative flex h-6 w-11 items-center rounded-full transition-all duration-300
              
              ${skillsCategory ? "bg-indigo-600" : "bg-slate-300"}
            `}
          >
            <div
              className={`
                h-5 w-5 rounded-full bg-white shadow-md transition-all duration-300
                
                ${skillsCategory ? "translate-x-5" : "translate-x-0.5"}
              `}
            />
          </button>
        </div>
      </div>

      {/* SIMPLE MODE */}

      {!skillsCategory && (
        <>
          {/* INPUT */}

          <div className="mt-6">
            <label className="mb-1.5 block text-xs font-medium text-slate-700">
              Add Skills
            </label>

            <div className="flex gap-2">
              <input
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                placeholder="React, Docker..."
                className="
                  h-10 flex-1 rounded-xl
                  border border-slate-200
                  bg-white px-3.5
                  text-[13px] text-slate-700
                  outline-none transition-all duration-300
                  placeholder:text-slate-400
                  focus:border-indigo-500
                  focus:ring-4 focus:ring-indigo-100
                "
              />

              <button
                onClick={() => handleAddSimpleSkill(skillInput)}
                className="
                  inline-flex items-center gap-2
                  rounded-xl bg-indigo-600
                  px-4 py-2 text-xs
                  font-medium text-white
                  shadow-md shadow-indigo-200
                  transition-all duration-300
                  hover:bg-indigo-700
                "
              >
                <HiPlus className="text-sm" />
                Add
              </button>
            </div>
          </div>

          {/* SUGGESTIONS */}

          <div className="mt-5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-medium text-slate-700">
                Suggested Skills
              </p>

              <p className="text-[11px] text-slate-400">Click to add quickly</p>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {skillSuggestions.map((skill) => {
                const alreadyAdded = simpleSkills.includes(skill);

                return (
                  <button
                    key={skill}
                    disabled={alreadyAdded}
                    onClick={() => handleAddSimpleSkill(skill)}
                    className={`
                        rounded-full border px-3 py-1.5 text-[11px] font-medium transition-all duration-300
                        
                        ${
                          alreadyAdded
                            ? "cursor-not-allowed border-indigo-200 bg-indigo-50 text-indigo-600"
                            : "border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                        }
                      `}
                  >
                    {skill}
                  </button>
                );
              })}
            </div>
          </div>

          {/* SKILLS */}

          <div className="mt-5 flex flex-wrap gap-2">
            {simpleSkills.map((skill) => (
              <div
                key={skill}
                className="
                    inline-flex items-center gap-2
                    rounded-full border border-indigo-100
                    bg-indigo-50 px-3 py-1.5
                    text-[11px] font-medium text-indigo-700
                  "
              >
                {skill}

                <button onClick={() => handleRemoveSimpleSkill(skill)}>
                  <HiXMark className="text-xs" />
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      {/* CATEGORY MODE */}

      {skillsCategory && (
        <>
          {/* CATEGORY INPUT */}

          <div className="mt-6">
            <label className="mb-1.5 block text-xs font-medium text-slate-700">
              Create Category
            </label>

            <div className="flex gap-2">
              <input
                type="text"
                value={categoryInput}
                onChange={(e) => setCategoryInput(e.target.value)}
                placeholder="Frontend"
                className="
                  h-10 flex-1 rounded-xl
                  border border-slate-200
                  bg-white px-3.5 text-[13px]
                  outline-none
                  focus:border-indigo-500
                  focus:ring-4 focus:ring-indigo-100
                "
              />

              <button
                onClick={handleAddCategory}
                className="
                  rounded-xl bg-indigo-600
                  px-4 py-2 text-xs
                  font-medium text-white
                "
              >
                Add
              </button>
            </div>
          </div>

          {/* CATEGORIES */}

          <div className="mt-6 space-y-4">
            {categorizedSkills.map((category, categoryIndex) => (
              <div
                key={`${category.title}-${categoryIndex}`}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
              >
                {/* TOP */}

                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-800">
                    {category.title}
                  </h3>

                  <button onClick={() => handleRemoveCategory(categoryIndex)}>
                    <HiXMark className="text-sm text-slate-500" />
                  </button>
                </div>

                {/* ADD SKILL */}

                <div className="mt-4 flex gap-2">
                  <input
                    type="text"
                    value={categorySkillInputs[categoryIndex] || ""}
                    onChange={(e) =>
                      setCategorySkillInputs((prev) => ({
                        ...prev,

                        [categoryIndex]: e.target.value,
                      }))
                    }
                    placeholder="Add skill..."
                    className="
                        h-10 flex-1 rounded-xl
                        border border-slate-200
                        bg-white px-3.5 text-[13px]
                        outline-none
                        focus:border-indigo-500
                        focus:ring-4 focus:ring-indigo-100
                      "
                  />

                  <button
                    onClick={() => handleAddCategorySkill(categoryIndex)}
                    className="
                        rounded-xl bg-indigo-600
                        px-4 py-2 text-xs
                        font-medium text-white
                      "
                  >
                    Add
                  </button>
                </div>

                {/* ITEMS */}

                <div className="mt-4 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <div
                      key={skill}
                      className="
                            inline-flex items-center gap-2
                            rounded-full border border-indigo-100
                            bg-indigo-50 px-3 py-1.5
                            text-[11px] font-medium text-indigo-700
                          "
                    >
                      {skill}

                      <button
                        onClick={() =>
                          handleRemoveCategorySkill(categoryIndex, skill)
                        }
                      >
                        <HiXMark className="text-xs" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* HELP */}

      <div className="mt-5 rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white px-4 py-4">
        <h4 className="text-xs font-semibold text-slate-800">
          Tips for better ATS matching
        </h4>

        <ul className="mt-2.5 space-y-1.5 text-[11px] leading-5 text-slate-500">
          <li>• Add role-specific technical skills</li>

          <li>• Include tools, frameworks, and technologies</li>

          <li>• Organize skills cleanly for better readability</li>
        </ul>
      </div>
    </div>
  );
};

export default SkillsForm;
