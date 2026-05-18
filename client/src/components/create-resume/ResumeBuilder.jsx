import StepBar from "./resume-builder/StepBar";

import { useResume } from "../../context/ResumeContext";

import { formSteps } from "./resume-builder/utils/formSteps";

const ResumeBuilder = () => {
  const {
    currentStep,
    setCurrentStep,
  } = useResume();

  /* ACTIVE FORM */

  const ActiveForm =
    formSteps[currentStep].component;

  /* NEXT STEP */

  const handleNext = () => {
    if (
      currentStep <
      formSteps.length - 1
    ) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  /* PREVIOUS STEP */

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  return (
    <div className="space-y-4 md:space-y-5">
      
      {/* STEP BAR */}

      <StepBar />

      {/* MAIN BUILDER */}

      <div className="flex flex-col gap-4 xl:flex-row">
        
        {/* LEFT SIDE */}

        <div className="flex-[3] h-fit flex flex-col justify-between gap-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-6">
          
          {/* FORM */}

          <ActiveForm />

          {/* ACTION BUTTONS */}

          <div className="mt-8 flex items-end justify-between">
            
            {/* PREVIOUS */}

            <button
              onClick={handlePrev}
              disabled={currentStep === 0}
              className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 transition-all duration-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            {/* NEXT */}

            <button
              onClick={handleNext}
              disabled={
                currentStep ===
                formSteps.length - 1
              }
              className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-md shadow-indigo-200 transition-all duration-300 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {currentStep ===
              formSteps.length - 1
                ? "Finish"
                : "Next Step"}
            </button>
          </div>
        </div>

        {/* RIGHT SIDE */}

        <div className="flex-[2]">
          
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:p-5">
            
            <h3 className="text-sm font-semibold text-slate-900">
              Live Preview
            </h3>

            <div className="mt-4 flex justify-center">
              
              <div className="h-[520px] w-full max-w-[320px] rounded-xl border border-slate-200 bg-slate-50">
                Preview Here
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;