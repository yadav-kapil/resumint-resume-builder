import { Link } from "react-router";
import { HiOutlineMail } from "react-icons/hi";

const ForgotPassword = () => {
  return (
    <section>
      <div className="text-center">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          Reset password
        </h1>
        <p className="mt-3 text-base text-slate-500">
          Enter your email and we will send reset instructions
        </p>
      </div>

      <form className="mt-9 space-y-5">
        <label className="block">
          <span className="text-sm font-semibold text-slate-950">
            Email address
          </span>
          <div className="mt-3 flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5 shadow-sm transition focus-within:border-indigo-300 focus-within:ring-4 focus-within:ring-indigo-100">
            <HiOutlineMail className="text-xl text-slate-400" />
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
          </div>
        </label>

        <button
          type="button"
          className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-fuchsia-500 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:opacity-90"
        >
          Send reset link
        </button>
      </form>

      <p className="mt-8 text-center text-sm text-slate-500">
        Remembered your password?{" "}
        <Link to="/login" className="font-semibold text-indigo-600">
          Back to login
        </Link>
      </p>
    </section>
  );
};

export default ForgotPassword;
