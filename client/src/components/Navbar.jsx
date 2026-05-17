import { useState } from "react";
import { NavLink } from "react-router";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { IoClose } from "react-icons/io5";
import { RiSparkling2Line } from "react-icons/ri";

import logo from "../assets/images/logo.png";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Generate", path: "/app/dashboard" },
    { name: "About", path: "/about" },
    { name: "Pricing", path: "/pricing" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="fixed top-0 z-50 w-full pt-2">
      <div className="relative mx-auto w-[93%] max-w-7xl">
        {/* Main Navbar */}
        <nav className="h-16 rounded-xl border border-slate-200/80 bg-white/90 backdrop-blur-xl shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
          <div className="flex h-full items-center justify-between px-5 md:px-7 lg:px-8">
            {/* Logo */}
            <NavLink
              to="/"
              className="flex items-center gap-2.5 select-none"
            >
              <img
                src={logo}
                alt="Resumint Logo"
                className="h-8 md:h-9 w-auto object-contain"
              />

              <div className="flex flex-col leading-none">
                <h1 className="font-outfit text-[1.05rem] font-semibold tracking-tight text-slate-900">
                  Resumint
                </h1>
              </div>
            </NavLink>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-1.5 font-outfit text-[14px] font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-indigo-50 text-indigo-600"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>

            {/* Desktop Buttons */}
            <div className="hidden md:flex items-center gap-2.5">
              <button className="rounded-lg border border-slate-300 px-4 py-2 text-[14px] font-medium text-slate-700 transition hover:bg-slate-100 cursor-pointer">
                Sign In
              </button>

              <button className="group flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-[14px] font-medium text-white shadow-md shadow-indigo-200/50 transition hover:bg-indigo-700 cursor-pointer">
                <RiSparkling2Line className="text-base transition-transform group-hover:rotate-12" />
                Get Started
              </button>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex h-9 w-9 items-center justify-center rounded-lg transition hover:bg-slate-100 md:hidden"
            >
              {isMenuOpen ? (
                <IoClose className="text-[1.7rem] text-slate-800" />
              ) : (
                <HiOutlineMenuAlt3 className="text-[1.7rem] text-slate-800" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown */}
        <div
          className={`absolute left-0 top-full mt-2 w-full origin-top transition-all duration-200 md:hidden ${
            isMenuOpen
              ? "visible scale-y-100 opacity-100"
              : "invisible scale-y-95 opacity-0"
          }`}
        >
          <div className="rounded-xl border border-slate-200 bg-white shadow-xl shadow-slate-200/40">
            <div className="flex flex-col p-3">
              {/* Links */}
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsMenuOpen(false)}
                    className={({ isActive }) =>
                      `rounded-lg px-4 py-3 text-[15px] font-medium transition-all duration-200 ${
                        isActive
                          ? "bg-indigo-50 text-indigo-600"
                          : "text-slate-700 hover:bg-slate-100"
                      }`
                    }
                  >
                    {link.name}
                  </NavLink>
                ))}
              </div>

              {/* Divider */}
              <div className="my-3 h-px bg-slate-200" />

              {/* Buttons */}
              <div className="flex flex-col gap-2">
                <button className="w-full rounded-lg border border-slate-300 py-2.5 text-[14px] font-medium text-slate-700 transition hover:bg-slate-100">
                  Sign In
                </button>

                <button className="flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 py-2.5 text-[14px] font-medium text-white shadow-md shadow-indigo-200/50 transition hover:bg-indigo-700">
                  <RiSparkling2Line className="text-base" />
                  Get Started
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;