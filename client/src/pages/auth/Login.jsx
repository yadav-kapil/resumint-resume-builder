import { Link } from "react-router";
import { FcGoogle } from "react-icons/fc";
import { HiOutlineLockClosed, HiOutlineMail } from "react-icons/hi";

const Login = () => {
  return (
    <section>
      <div className="text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          Welcome back
        </h1>
        <p className="mt-3 text-base text-slate-500">
          Sign in to continue to your account
        </p>
      </div>

      <div className="mt-9 space-y-4">
        <button
          type="button"
          className="flex w-full items-center justify-center gap-4 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50/40"
        >
          <FcGoogle className="text-2xl" />
          Continue with Google
        </button>
      </div>

      <div className="my-6 flex items-center gap-4">
        <div className="h-px flex-1 bg-slate-200" />
        <span className="text-sm text-slate-400">or</span>
        <div className="h-px flex-1 bg-slate-200" />
      </div>

      <form className="space-y-4">
        <label className="block">
          <span className="text-sm font-semibold text-slate-950">
            Email address
          </span>
          <div className="mt-2.5 flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm transition focus-within:border-indigo-300 focus-within:ring-4 focus-within:ring-indigo-100">
            <HiOutlineMail className="text-xl text-slate-400" />
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
          </div>
        </label>

        <label className="block">
          <span className="flex items-center justify-between gap-4 text-sm font-semibold text-slate-950">
            Password
            <Link
              to="/forgot-password"
              className="font-medium text-indigo-600 hover:text-indigo-700"
            >
              Forgot password?
            </Link>
          </span>

          <div className="mt-2.5 flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm transition focus-within:border-indigo-300 focus-within:ring-4 focus-within:ring-indigo-100">
            <HiOutlineLockClosed className="text-xl text-slate-400" />
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
          </div>
        </label>

        <label className="flex items-center gap-3 text-sm text-slate-600">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-slate-300 text-indigo-600"
          />
          Remember me
        </label>

        <button
          type="button"
          className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-fuchsia-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:opacity-90"
        >
          Sign in
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-slate-500">
        Don't have an account?{" "}
        <Link to="/signup" className="font-semibold text-indigo-600">
          Sign up
        </Link>
      </p>
    </section>
  );
};

export default Login;
