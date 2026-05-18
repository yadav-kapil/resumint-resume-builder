import {
  FaEnvelope,
  FaGlobe,
  FaLinkedin,
  FaLocationDot,
  FaPhone,
} from "react-icons/fa6";

import { useResume } from "../../../../context/ResumeContext";

const formatRange = (startDate, endDate, fallback = "") => {
  if (!startDate && !endDate) return "";
  return `${startDate || ""}${startDate || endDate ? " - " : ""}${
    endDate || fallback
  }`;
};

const Section = ({ title, children }) => (
  <section className="border-t border-slate-300 pt-[4.5mm]">
    <h2 className="text-[10.5pt] font-extrabold uppercase leading-none text-slate-950">
      {title}
    </h2>

    <div className="mt-[3.5mm]">{children}</div>
  </section>
);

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

const TemplateOne = () => {
  const { resumeData, skillsCategory } = useResume();

  const { personal, summary, experience, education, skills, projects } =
    resumeData;

  const educationList = Array.isArray(education) ? education : [];
  const experienceList = Array.isArray(experience) ? experience : [];
  const projectList = Array.isArray(projects) ? projects : [];
  const simpleSkills = Array.isArray(skills?.simple) ? skills.simple : [];
  const categorizedSkills = normalizeCategorizedSkills(skills?.categorized);

  return (
    <div className="resume-a4-page mx-auto bg-white text-[10pt] leading-[1.45] text-slate-800 shadow-[0_22px_60px_rgba(15,23,42,0.18)] print:shadow-none">
      {(personal.fullName || personal.jobTitle) && (
        <header className="border-b border-slate-300 pb-[5mm] text-center">
          {personal.fullName && (
            <h1 className="text-[23pt] font-extrabold uppercase leading-none text-slate-950">
              {personal.fullName}
            </h1>
          )}

          {personal.jobTitle && (
            <p className="mt-[2.5mm] text-[11pt] font-semibold leading-tight text-slate-700">
              {personal.jobTitle}
            </p>
          )}

          {(personal.phone ||
            personal.email ||
            personal.location ||
            personal.linkedin ||
            personal.website) && (
            <div className="mt-[4mm] flex flex-wrap items-center justify-center gap-x-[4mm] gap-y-[1.5mm] text-[8.5pt] leading-tight text-slate-600">
              {personal.phone && (
                <div className="flex min-w-0 items-center gap-[1.5mm]">
                  <FaPhone className="shrink-0 text-[7.5pt]" />
                  <span>{personal.phone}</span>
                </div>
              )}

              {personal.email && (
                <div className="flex min-w-0 items-center gap-[1.5mm]">
                  <FaEnvelope className="shrink-0 text-[7.5pt]" />
                  <span className="break-all">{personal.email}</span>
                </div>
              )}

              {personal.location && (
                <div className="flex min-w-0 items-center gap-[1.5mm]">
                  <FaLocationDot className="shrink-0 text-[7.5pt]" />
                  <span>{personal.location}</span>
                </div>
              )}

              {personal.linkedin && (
                <div className="flex min-w-0 items-center gap-[1.5mm]">
                  <FaLinkedin className="shrink-0 text-[7.5pt]" />
                  <span className="break-all">{personal.linkedin}</span>
                </div>
              )}

              {personal.website && (
                <div className="flex min-w-0 items-center gap-[1.5mm]">
                  <FaGlobe className="shrink-0 text-[7.5pt]" />
                  <span className="break-all">{personal.website}</span>
                </div>
              )}
            </div>
          )}
        </header>
      )}

      <main className="mt-[5.5mm] space-y-[5.5mm]">
        {summary && (
          <Section title="Professional Summary">
            <p className="text-[9.6pt] leading-[1.48] text-slate-700">
              {summary}
            </p>
          </Section>
        )}

        {experienceList.length > 0 && (
          <Section title="Work Experience">
            <div className="space-y-[4mm]">
              {experienceList.map((exp, index) => {
                const dateRange = formatRange(
                  exp.startDate,
                  exp.endDate,
                  "Present",
                );

                return (
                  <article
                    key={index}
                    className="resume-page-break-avoid text-[9.6pt]"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-x-[5mm] gap-y-[1mm]">
                      {exp.jobTitle && (
                        <h3 className="font-bold leading-snug text-slate-950">
                          {exp.jobTitle}
                        </h3>
                      )}

                      {dateRange && (
                        <p className="text-[8.7pt] font-medium leading-snug text-slate-500">
                          {dateRange}
                        </p>
                      )}
                    </div>

                    {exp.company && (
                      <p className="mt-[0.7mm] font-semibold leading-snug text-slate-700">
                        {exp.company}
                      </p>
                    )}

                    {exp.description && (
                      <p className="mt-[1.5mm] leading-[1.45] text-slate-700">
                        {exp.description}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          </Section>
        )}

        {educationList.length > 0 && (
          <Section title="Education">
            <div className="space-y-[3.5mm]">
              {educationList.map((edu, index) => {
                const dateRange = formatRange(edu.startDate, edu.endDate);

                return (
                  <article
                    key={index}
                    className="resume-page-break-avoid text-[9.6pt]"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-x-[5mm] gap-y-[1mm]">
                      {edu.degree && (
                        <h3 className="font-bold leading-snug text-slate-950">
                          {edu.degree}
                        </h3>
                      )}

                      {dateRange && (
                        <p className="text-[8.7pt] font-medium leading-snug text-slate-500">
                          {dateRange}
                        </p>
                      )}
                    </div>

                    {edu.school && (
                      <p className="mt-[0.7mm] font-semibold leading-snug text-slate-700">
                        {edu.school}
                      </p>
                    )}

                    {edu.description && (
                      <p className="mt-[1.5mm] leading-[1.45] text-slate-700">
                        {edu.description}
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          </Section>
        )}

        {projectList.length > 0 && (
          <Section title="Projects">
            <div className="space-y-[4mm]">
              {projectList.map((project, index) => (
                <article
                  key={index}
                  className="resume-page-break-avoid text-[9.6pt]"
                >
                  {/* TOP */}

                  <div className="flex flex-wrap items-start justify-between gap-x-[4mm] gap-y-[1mm]">
                    {/* TITLE */}

                    {project.title && (
                      <h3 className="font-bold leading-snug text-slate-950">
                        {project.title}
                      </h3>
                    )}

                    {/* LINKS */}

                    {(project.liveLink || project.githubLink) && (
                      <div className="flex flex-wrap items-center gap-[2mm] text-[8.5pt] font-medium text-slate-500">
                        {project.liveLink && (
                          <a
                            href={project.liveLink}
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-slate-700"
                          >
                            Live
                          </a>
                        )}

                        {project.githubLink && (
                          <a
                            href={project.githubLink}
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-slate-700"
                          >
                            GitHub
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  {/* TECH STACK */}

                  {project.techStack?.length > 0 && (
                    <p className="mt-[0.8mm] text-[8.8pt] font-semibold leading-snug text-slate-500">
                      {project.techStack.join(" • ")}
                    </p>
                  )}

                  {/* DESCRIPTION */}

                  {project.description && (
                    <p className="mt-[1.5mm] leading-[1.45] text-slate-700">
                      {project.description}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </Section>
        )}
        {((!skillsCategory && simpleSkills.length > 0) ||
          (skillsCategory && categorizedSkills.length > 0)) && (
          <Section title="Skills">
            <div className="space-y-[2.5mm] text-[9.4pt] leading-[1.45] text-slate-700">
              {/* SIMPLE SKILLS */}

              {!skillsCategory && simpleSkills.length > 0 && (
                <p>{simpleSkills.join(", ")}</p>
              )}

              {/* CATEGORIZED SKILLS */}

              {skillsCategory &&
                categorizedSkills.length > 0 &&
                categorizedSkills.map((category, index) => (
                  <p key={index}>
                    <span className="font-bold text-slate-950">
                      {category.title}:{" "}
                    </span>

                    {category.skills.join(", ")}
                  </p>
                ))}
            </div>
          </Section>
        )}
      </main>
    </div>
  );
};

export default TemplateOne;
