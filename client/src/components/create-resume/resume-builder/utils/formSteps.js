import PersonalDetailsForm from "../forms/PersonalDetailsForm";

import SummaryForm from "../forms/SummaryForm";

import ExperienceForm from "../forms/ExperienceForm";

import EducationForm from "../forms/EducationForm";

import SkillsForm from "../forms/SkillsForm";

import ReviewForm from "../forms/ReviewForm";
import ProjectsForm from '../forms/ProjectsForm';

export const formSteps = [
  {
    id: 0,
    title: "Personal Details",
    component: PersonalDetailsForm,
  },

  {
    id: 1,
    title: "Professional Summary",
    component: SummaryForm,
  },

  {
    id: 2,
    title: "Work Experience",
    component: ExperienceForm,
  },

  {
    id: 3,
    title: "Education",
    component: EducationForm,
  },

  {
    id: 4,
    title: "Skills",
    component: SkillsForm,
  },

  {
    id: 5,
    title: "Projects",
    component: ProjectsForm,
  },
  {
    id: 6,
    title: "Review & Optimize",
    component: ReviewForm,
  },
];
