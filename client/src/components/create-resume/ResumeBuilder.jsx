import StepBar from "./resume-builder/StepBar";
import { HiPrinter } from "react-icons/hi2";

import { useResume } from "../../context/ResumeContext";

import { formSteps } from "./resume-builder/utils/formSteps";
import TemplateOne from "./resume-builder/templates/TemplateOne";

const A4_WIDTH_PX = 794;
const A4_HEIGHT_PX = 1123;
const PREVIEW_SCALE = 0.55;

const ResumeBuilder = () => {
  const { currentStep, setCurrentStep } = useResume();

  /* ACTIVE FORM */

  const ActiveForm = formSteps[currentStep].component;
  const previewSize = {
    width: A4_WIDTH_PX * PREVIEW_SCALE,
    height: A4_HEIGHT_PX * PREVIEW_SCALE,
  };

  /* NEXT STEP */

  const handleNext = () => {
    if (currentStep < formSteps.length - 1) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  /* PREVIOUS STEP */

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div className="space-y-4 md:space-y-5">
      {/* STEP BAR */}

      <StepBar />

      {/* MAIN BUILDER */}

      <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_540px] 2xl:grid-cols-[minmax(0,1fr)_600px]">
        {/* LEFT SIDE */}

        <div className="flex h-fit min-w-0 flex-col justify-between gap-8 rounded-lg border border-slate-200 bg-white p-4 shadow-sm md:p-6">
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
              onClick={
                currentStep === formSteps.length - 1
                  ? handlePrintPdf
                  : handleNext
              }
              className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-md shadow-indigo-200 transition-all duration-300 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {currentStep === formSteps.length - 1 ? "Print PDF" : "Next Step"}
            </button>
          </div>
        </div>

        {/* RIGHT SIDE */}

        <div className="min-w-0 xl:block">
          <div className="overflow-hidden xl:sticky xl:top-24 rounded-lg border border-slate-200 bg-slate-100 p-4 shadow-sm">
            {/* TOPBAR */}

            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold text-slate-700">
                  Resume Preview
                </h2>

                <p className="text-xs text-slate-500">A4 live preview</p>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-gradient-to-r from-emerald-50 to-green-50 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-emerald-700 shadow-sm shadow-emerald-100">
                {/* LIVE DOT */}
                <span className="relative flex h-2.5 w-2.5">
                  {/* ANIMATED PING */}

                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />

                  {/* SOLID DOT */}

                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
                {/* TEXT */}
                Live Preview
              </div>
            </div>

            {/* PREVIEW */}

            <div className="max-h-[calc(100vh-190px)] overflow-auto rounded-lg bg-slate-200 p-5">
              {/* SCALE WRAPPER */}

              <div className="resume-preview-shell mx-auto" style={previewSize}>
                <div
                  className="resume-preview-scale"
                  style={{
                    width: A4_WIDTH_PX,
                    transform: `scale(${PREVIEW_SCALE})`,
                    transformOrigin: "top left",
                  }}
                >
                  <TemplateOne />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;
