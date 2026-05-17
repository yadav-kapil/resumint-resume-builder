import { Link } from "react-router";
import { FcGoogle } from "react-icons/fc";
import {
  HiOutlineLockClosed,
  HiOutlineMail,
  HiOutlineUser,
} from "react-icons/hi";

const Signup = () => {
  return (
    <section>
      <div className="text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          Create account
        </h1>
        <p className="mt-3 text-base text-slate-500">
          Start building better resumes today
        </p>
      </div>

      <div className="mt-7">
        <button
          type="button"
          className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50/40"
        >
          <FcGoogle className="text-2xl" />
          Continue with Google
        </button>
      </div>

      <div className="my-5 flex items-center gap-4">
        <div className="h-px flex-1 bg-slate-200" />
        <span className="text-sm text-slate-400">or</span>
        <div className="h-px flex-1 bg-slate-200" />
      </div>

      <form className="space-y-3.5">
        <label className="block">
          <span className="text-sm font-semibold text-slate-950">
            Full name
          </span>
          <div className="mt-2 flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm transition focus-within:border-indigo-300 focus-within:ring-4 focus-within:ring-indigo-100">
            <HiOutlineUser className="text-xl text-slate-400" />
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
          </div>
        </label>

        <label className="block">
          <span className="text-sm font-semibold text-slate-950">
            Email address
          </span>
          <div className="mt-2 flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm transition focus-within:border-indigo-300 focus-within:ring-4 focus-within:ring-indigo-100">
            <HiOutlineMail className="text-xl text-slate-400" />
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
          </div>
        </label>

        <label className="block">
          <span className="text-sm font-semibold text-slate-950">
            Password
          </span>
          <div className="mt-2 flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm transition focus-within:border-indigo-300 focus-within:ring-4 focus-within:ring-indigo-100">
            <HiOutlineLockClosed className="text-xl text-slate-400" />
            <input
              type="password"
              placeholder="Create a password"
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
          </div>
        </label>

        <button
          type="button"
          className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-fuchsia-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:opacity-90"
        >
          Sign up
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-slate-500">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-indigo-600">
          Sign in
        </Link>
      </p>
    </section>
  );
};

export default Signup;
