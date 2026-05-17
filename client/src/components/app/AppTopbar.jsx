import {
  HiOutlineBell,
  HiOutlineChevronDown,
  HiOutlineMenu,
  HiOutlineX,
} from "react-icons/hi";

const AppTopbar = ({ isSidebarOpen, onMenuClick }) => {
  return (
    <header className="sticky top-0 z-[60] border-b border-slate-200/80 bg-[#fbfbff]/90 px-4 py-4 backdrop-blur-xl sm:px-6 lg:px-8 md:z-30">
      <div className="flex h-12 items-center justify-between md:justify-end">
        <button
          type="button"
          onClick={onMenuClick}
          className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 transition hover:bg-white hover:text-indigo-600 hover:shadow-sm md:hidden"
          aria-label={isSidebarOpen ? "Close sidebar" : "Open sidebar"}
        >
          {isSidebarOpen ? (
            <HiOutlineX className="text-2xl" />
          ) : (
            <HiOutlineMenu className="text-2xl" />
          )}
        </button>

        <div className="flex items-center gap-4">
          <button
            type="button"
            className="relative flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition hover:bg-white hover:text-indigo-600 hover:shadow-sm"
            aria-label="Notifications"
          >
            <HiOutlineBell className="text-xl" />
            <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-violet-600 ring-2 ring-[#fbfbff]" />
          </button>

          <button
            type="button"
            className="flex items-center gap-3 rounded-2xl px-2 py-1.5 transition hover:bg-white hover:shadow-sm"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-fuchsia-500 text-base font-semibold text-white shadow-lg shadow-indigo-200">
              A
            </div>

            <div className="hidden text-left sm:block">
              <p className="text-sm font-semibold leading-5 text-slate-950">
                Aman Verma
              </p>
              <p className="text-xs font-medium text-indigo-600">
                Premium Plan
              </p>
            </div>

            <HiOutlineChevronDown className="hidden text-lg text-slate-500 sm:block" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default AppTopbar;
