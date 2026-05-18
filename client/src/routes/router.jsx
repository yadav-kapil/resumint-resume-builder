import { createBrowserRouter, Navigate, NavLink } from "react-router";
import MainLayout from "../layouts/MainLayout";
import AppLayout from "../layouts/AppLayout";
import AuthLayout from "../layouts/AuthLayout";
import Home from "../pages/Home";
import Error from "../pages/Error";
import Login from "../pages/auth/Login";
import Signup from "../pages/auth/Signup";
import ForgotPassword from "../pages/auth/ForgotPassword";
import Dashboard from "../pages/app/Dashboard";
import CreateResume from "../pages/app/CreateResume";
import MyResumes from "../pages/app/MyResumes";
import ATSChecker from "../pages/app/ATSChecker";
import UpdateExisting from "../pages/app/UpdateExisting";
import AppTemplates from "../pages/app/AppTemplates";
import CoverLetters from "../pages/app/CoverLetters";
import Downloads from "../pages/app/Downloads";
import SavedLinks from "../pages/app/SavedLinks";
import Settings from "../pages/app/Settings";
import HelpSupport from "../pages/app/HelpSupport";
import CreateResumeMain from "../components/create-resume/CreateResumeMain";
import ResumeFlow from '../components/create-resume/ResumeFlow';
import ResumeLinkdin from "../components/create-resume/ResumeLinkdin";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <Error />,
    children: [
      {
        index: true,
        element: <Home />,
      },
    ],
  },
  {
    path: "/",
    element: <AuthLayout />,
    errorElement: <Error />,
    children: [
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "signup",
        element: <Signup />,
      },
      {
        path: "forgot-password",
        element: <ForgotPassword />,
      },
    ],
  },
  {
    path: "/app",
    element: <AppLayout />,
    errorElement: <Error />,
    children: [
      {
        index: true,
        element: <Navigate to="dashboard" replace />,
      },
      {
        path: "dashboard",
        element: <Dashboard />,
      },
      {
        path: "create-resume",
        element: <CreateResume />,
        children: [
          {
            index: true,
            element: <CreateResumeMain />,
          },
          {
            path: "build",
            element: <ResumeFlow />,
          },
          {
            path: "linkedin",
            element: <ResumeLinkdin />
          }
        ],
      },
      {
        path: "resumes",
        element: <MyResumes />,
      },
      {
        path: "ats-checker",
        element: <ATSChecker />,
      },
      {
        path: "update-existing",
        element: <UpdateExisting />,
      },
      {
        path: "update-resume",
        element: <UpdateExisting />,
      },
      {
        path: "templates",
        element: <AppTemplates />,
      },
      {
        path: "cover-letters",
        element: <CoverLetters />,
      },
      {
        path: "downloads",
        element: <Downloads />,
      },
      {
        path: "saved-links",
        element: <SavedLinks />,
      },
      {
        path: "settings",
        element: <Settings />,
      },
      {
        path: "help-support",
        element: <HelpSupport />,
      },
    ],
  },
]);

export default router;
