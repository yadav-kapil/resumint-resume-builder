import { useResume } from "../../../context/ResumeContext";

const steps = [
  "Personal Details",
  "Professional Summary",
  "Work Experience",
  "Education",
  "Skills",
  "Projects",
  "Review & Optimize",
];

const StepBar = () => {
  const { currentStep } = useResume();

  const progressPercentage =
    ((currentStep + 1) / steps.length) * 100;

  return (
    <>
      {/* MOBILE */}

      <div className="md:hidden">
        
        <div className="rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
          
          {/* TOP */}

          <div className="flex items-center justify-between">
            
            <p className="text-[11px] font-medium text-slate-500">
              Step {currentStep + 1} of {steps.length}
            </p>

            <p className="text-[11px] font-semibold text-indigo-600">
              {Math.round(progressPercentage)}%
            </p>
          </div>

          {/* TITLE */}

          <h3 className="mt-3 text-sm font-semibold text-slate-900">
            {steps[currentStep]}
          </h3>

          {/* PROGRESS BAR */}

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
            
            <div
              className="h-full rounded-full bg-indigo-600 transition-all duration-300"
              style={{
                width: `${progressPercentage}%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* DESKTOP */}

      <div className="hidden md:block">
        
        <div className="w-full overflow-x-auto rounded-2xl border border-slate-200 bg-white px-2 py-3 shadow-sm sm:px-4 sm:py-4 lg:px-5 lg:py-4">
          
          <div className="flex min-w-[560px]">
            
            {steps.map((step, index) => {
              const isActive =
                currentStep === index;

              const isCompleted =
                currentStep > index;

              return (
                <div
                  key={step}
                  className="flex flex-1 flex-col"
                >
                  
                  {/* TOP */}

                  <div className="flex items-center">
                    
                    {/* LEFT LINE */}

                    <div className="flex-1">
                      {index !== 0 && (
                        <div
                          className={`
                            h-[2px] w-full transition-colors duration-300
                            
                            ${
                              isCompleted ||
                              currentStep == index
                                ? "bg-indigo-500"
                                : "bg-slate-200"
                            }
                          `}
                        />
                      )}
                    </div>

                    {/* CIRCLE */}

                    <div
                      className={`
                        relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-[9px] font-semibold transition-all duration-300 sm:h-7 sm:w-7 sm:text-[10px]
                      
                        ${
                          isActive
                            ? "border-indigo-600 bg-indigo-600 text-white shadow-md shadow-indigo-200"
                            : isCompleted
                            ? "border-indigo-600 bg-indigo-50 text-indigo-600"
                            : "border-slate-200 bg-white text-slate-500"
                        }
                      `}
                    >
                      {index + 1}
                    </div>

                    {/* RIGHT LINE */}

                    <div className="flex-1">
                      {index !==
                        steps.length - 1 && (
                        <div
                          className={`
                            h-[2px] w-full transition-colors duration-300
                            
                            ${
                              isCompleted
                                ? "bg-indigo-500"
                                : "bg-slate-200"
                            }
                          `}
                        />
                      )}
                    </div>
                  </div>

                  {/* BOTTOM */}

                  <div className="pt-1.5 text-center sm:pt-2">
                    
                    <p
                      className={`
                        px-1 text-[9px] font-medium leading-tight transition-colors duration-300 sm:text-[10px] lg:text-[11px]
                      
                        ${
                          isActive
                            ? "text-indigo-600"
                            : isCompleted
                            ? "text-slate-700"
                            : "text-slate-500"
                        }
                      `}
                    >
                      {step}
                    </p>

                    {isActive && (
                      <div className="mx-auto mt-1.5 h-[2px] w-8 rounded-full bg-indigo-600 sm:w-10 lg:w-14" />
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default StepBar;