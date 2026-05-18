import ResumeContextProvider from "../../context/ResumeContext";
import { Outlet } from 'react-router';

const CreateResume = () => {
  return (
    <ResumeContextProvider>
      <Outlet />
    </ResumeContextProvider>
  );
};

export default CreateResume;
