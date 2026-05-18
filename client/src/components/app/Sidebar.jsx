import { NavLink } from "react-router";
import {
  HiOutlineChevronLeft,
  HiOutlineCog,
  HiOutlineDocumentAdd,
  HiOutlineDocumentText,
  HiOutlineDownload,
  HiOutlineLink,
  HiOutlineMail,
  HiOutlineQuestionMarkCircle,
  HiOutlineShieldCheck,
  HiOutlineTemplate,
  HiOutlineUpload,
  HiOutlineViewGrid,
} from "react-icons/hi";

import logo from "../../assets/images/logo.png";

const sidebarLinks = [
  { name: "Dashboard", path: "/app/dashboard", icon: HiOutlineViewGrid },
  {
    name: "Create Resume",
    path: "/app/create-resume",
    icon: HiOutlineDocumentAdd,
  },
  { name: "My Resumes", path: "/app/resumes", icon: HiOutlineDocumentText },
  { name: "ATS Checker", path: "/app/ats-checker", icon: HiOutlineShieldCheck },
  {
    name: "Update Existing",
    path: "/app/update-existing",
    icon: HiOutlineUpload,
  },
  { name: "Templates", path: "/app/templates", icon: HiOutlineTemplate },
  { name: "Cover Letters", path: "/app/cover-letters", icon: HiOutlineMail },
  { name: "Downloads", path: "/app/downloads", icon: HiOutlineDownload },
  { name: "Saved Links", path: "/app/saved-links", icon: HiOutlineLink },
];

const bottomLinks = [
  { name: "Settings", path: "/app/settings", icon: HiOutlineCog },
  {
    name: "Help & Support",
    path: "/app/help-support",
    icon: HiOutlineQuestionMarkCircle,
  },
];

const Sidebar = ({ isCollapsed, isOpen, onClose, onToggleCollapse }) => {
  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-x-0 bottom-0 top-20 z-40 bg-slate-950/30 backdrop-blur-sm transition-all duration-300 ease-out md:hidden ${
          isOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      />

      <aside
        className={`fixed bottom-0 left-0 top-20 z-50 w-[280px] border-r border-slate-200 bg-white shadow-[18px_0_60px_rgba(99,102,241,0.12)] transition-[transform,opacity,box-shadow,width] duration-300 ease-out md:inset-y-0 md:top-0 md:block md:translate-x-0 md:opacity-100 ${
          isOpen
            ? "translate-x-0 opacity-100 shadow-[22px_0_70px_rgba(79,70,229,0.16)]"
            : "pointer-events-none -translate-x-full opacity-0 md:pointer-events-auto"
        } ${isCollapsed ? "md:w-20" : "md:w-60"}`}
      >
        <div className="flex h-full flex-col overflow-y-auto px-3 py-4">
        <div className="flex items-center justify-between gap-2">
          {!isCollapsed && (
            <NavLink to='/' className="flex items-center gap-3 overflow-hidden">
              <img
                src={logo}
                alt="ResumeAI"
                className="h-8 w-8 shrink-0 rounded-xl object-contain"
              />

              <h1 className="truncate text-lg font-semibold tracking-tight text-slate-950">
                Resu<span className="text-indigo-600">mint</span>
              </h1>
            </NavLink>
          )}

          <button
            type="button"
            onClick={onToggleCollapse}
            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:border-indigo-200 hover:text-indigo-600 md:flex"
            aria-label="Toggle sidebar"
          >
            <HiOutlineChevronLeft
              className={`text-lg transition ${
                isCollapsed ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        <nav className="mt-7 flex flex-1 flex-col gap-0.5">
          {sidebarLinks.map((link) => (
            <SidebarLink
              key={link.name}
              link={link}
              isCollapsed={isCollapsed}
              onClick={onClose}
            />
          ))}
        </nav>

        <div className="border-t border-slate-200 pt-3">
          <div className="flex flex-col gap-0.5">
            {bottomLinks.map((link) => (
              <SidebarLink
                key={link.name}
                link={link}
                isCollapsed={isCollapsed}
                onClick={onClose}
              />
            ))}
          </div>

          {!isCollapsed && (
            <div className="mt-5 rounded-xl border border-indigo-100 bg-gradient-to-br from-white to-indigo-50 p-3 text-center shadow-sm">
              <div className="mx-auto flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-fuchsia-500 text-white shadow-lg shadow-indigo-200">
                <HiOutlineTemplate className="text-lg" />
              </div>

              <h3 className="mt-3 text-[13px] font-semibold text-slate-950">
                Upgrade to Pro
              </h3>

              <p className="mt-1.5 text-[11px] leading-4 text-slate-500">
                Unlock premium templates and AI features.
              </p>

              <button className="mt-3 w-full rounded-lg bg-gradient-to-r from-indigo-600 to-violet-500 px-3 py-2 text-xs font-semibold text-white shadow-lg shadow-indigo-200/60 transition hover:opacity-90">
                Upgrade Now
              </button>
            </div>
          )}
        </div>
      </div>
    </aside>
    </>
  );
};

const SidebarLink = ({ link, isCollapsed, onClick }) => {
  const Icon = link.icon;

  return (
    <NavLink
      to={link.path}
      onClick={onClick}
      title={isCollapsed ? link.name : undefined}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-lg px-2.5 py-2 text-[13px] font-medium transition ${
          isCollapsed ? "justify-center" : ""
        } ${
          isActive
            ? "bg-indigo-50 text-indigo-600"
            : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
        }`
      }
    >
      <Icon className="text-base" />
      {!isCollapsed && <span>{link.name}</span>}
    </NavLink>
  );
};

export default Sidebar;
