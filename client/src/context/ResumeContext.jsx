import { createContext, useContext, useState } from "react";
import { initialResumeData } from "../components/create-resume/resume-builder/utils/initialResumeData";

export const ResumeContext = createContext();

const ResumeContextProvider = ({ children }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const [resumeData, setResumeData] = useState(initialResumeData);


  return (
    <ResumeContext.Provider
      value={{
        currentStep,
        setCurrentStep,
        resumeData,
        setResumeData,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
};

export default ResumeContextProvider;

export const useResume = () => useContext(ResumeContext);
