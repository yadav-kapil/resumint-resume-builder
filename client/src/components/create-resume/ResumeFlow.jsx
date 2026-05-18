import { useResume } from "../../context/ResumeContext";
import ResumeBuilder from "./ResumeBuilder";

const ResumeFlow = () => {
  const { buildState } = useResume();
  return (
    <>
      {buildState === "build" && <ResumeBuilder />}
      {buildState === "submit" && <div>Wait ...</div>}
    </>
  );
};
export default ResumeFlow;
