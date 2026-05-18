import { createContext, useContext, useState } from "react";
import { initialResumeData } from "../components/create-resume/resume-builder/utils/initialResumeData";

export const ResumeContext = createContext();

const ResumeContextProvider = ({ children }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [buildState, setBuildState] = useState("build");
  const [resumeData, setResumeData] = useState(initialResumeData);
  const [skillsCategory, setSkillsCategory] = useState(false);

  return (
    <ResumeContext.Provider
      value={{
        currentStep,
        setCurrentStep,
        resumeData,
        setResumeData,
        buildState,
        setBuildState,
        skillsCategory,
        setSkillsCategory
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
};

export default ResumeContextProvider;

export const useResume = () => useContext(ResumeContext);
