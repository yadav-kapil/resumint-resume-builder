import { useResume } from "../../../../context/ResumeContext";

const PersonalDetailsForm = () => {
  const {
    resumeData,
    setResumeData,
  } = useResume();

  const personal =
    resumeData.personal;

  /* HANDLE CHANGE */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setResumeData((prev) => ({
      ...prev,

      personal: {
        ...prev.personal,

        [name]: value,
      },
    }));
  };

  return (
    <div>
      
      {/* HEADER */}

      <div>
        
        <h2 className="text-lg font-semibold tracking-tight text-slate-900 md:text-xl">
          Personal Details
        </h2>

        <p className="mt-1.5 text-xs leading-5 text-slate-500">
          Add your basic information for
          your resume header.
        </p>
      </div>

      {/* FORM */}

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        
        {/* FULL NAME */}

        <div>
          
          <label className="mb-1.5 block text-xs font-medium text-slate-700">
            Full Name
          </label>

          <input
            type="text"
            name="fullName"
            value={personal.fullName}
            onChange={handleChange}
            placeholder="Enter full name"
            className="
              h-10 w-full rounded-xl
              border border-slate-200
              bg-white px-3.5
              text-[13px] text-slate-700
              outline-none transition-all duration-300
              placeholder:text-slate-400
              focus:border-indigo-500
              focus:ring-4 focus:ring-indigo-100
            "
          />
        </div>

        {/* JOB TITLE */}

        <div>
          
          <label className="mb-1.5 block text-xs font-medium text-slate-700">
            Professional Title
          </label>

          <input
            type="text"
            name="jobTitle"
            value={personal.jobTitle}
            onChange={handleChange}
            placeholder="Software Engineer"
            className="
              h-10 w-full rounded-xl
              border border-slate-200
              bg-white px-3.5
              text-[13px] text-slate-700
              outline-none transition-all duration-300
              placeholder:text-slate-400
              focus:border-indigo-500
              focus:ring-4 focus:ring-indigo-100
            "
          />
        </div>

        {/* EMAIL */}

        <div>
          
          <label className="mb-1.5 block text-xs font-medium text-slate-700">
            Email Address
          </label>

          <input
            type="email"
            name="email"
            value={personal.email}
            onChange={handleChange}
            placeholder="example@gmail.com"
            className="
              h-10 w-full rounded-xl
              border border-slate-200
              bg-white px-3.5
              text-[13px] text-slate-700
              outline-none transition-all duration-300
              placeholder:text-slate-400
              focus:border-indigo-500
              focus:ring-4 focus:ring-indigo-100
            "
          />
        </div>

        {/* PHONE */}

        <div>
          
          <label className="mb-1.5 block text-xs font-medium text-slate-700">
            Phone Number
          </label>

          <input
            type="text"
            name="phone"
            value={personal.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            className="
              h-10 w-full rounded-xl
              border border-slate-200
              bg-white px-3.5
              text-[13px] text-slate-700
              outline-none transition-all duration-300
              placeholder:text-slate-400
              focus:border-indigo-500
              focus:ring-4 focus:ring-indigo-100
            "
          />
        </div>

        {/* LOCATION */}

        <div>
          
          <label className="mb-1.5 block text-xs font-medium text-slate-700">
            Location
          </label>

          <input
            type="text"
            name="location"
            value={personal.location}
            onChange={handleChange}
            placeholder="Bengaluru, India"
            className="
              h-10 w-full rounded-xl
              border border-slate-200
              bg-white px-3.5
              text-[13px] text-slate-700
              outline-none transition-all duration-300
              placeholder:text-slate-400
              focus:border-indigo-500
              focus:ring-4 focus:ring-indigo-100
            "
          />
        </div>

        {/* LINKEDIN */}

        <div>
          
          <label className="mb-1.5 block text-xs font-medium text-slate-700">
            LinkedIn Profile
          </label>

          <input
            type="text"
            name="linkedin"
            value={personal.linkedin}
            onChange={handleChange}
            placeholder="linkedin.com/in/username"
            className="
              h-10 w-full rounded-xl
              border border-slate-200
              bg-white px-3.5
              text-[13px] text-slate-700
              outline-none transition-all duration-300
              placeholder:text-slate-400
              focus:border-indigo-500
              focus:ring-4 focus:ring-indigo-100
            "
          />
        </div>

        {/* WEBSITE */}

        <div className="md:col-span-2">
          
          <label className="mb-1.5 block text-xs font-medium text-slate-700">
            Portfolio / Website
          </label>

          <input
            type="text"
            name="website"
            value={personal.website}
            onChange={handleChange}
            placeholder="yourwebsite.dev"
            className="
              h-10 w-full rounded-xl
              border border-slate-200
              bg-white px-3.5
              text-[13px] text-slate-700
              outline-none transition-all duration-300
              placeholder:text-slate-400
              focus:border-indigo-500
              focus:ring-4 focus:ring-indigo-100
            "
          />
        </div>
      </div>
    </div>
  );
};

export default PersonalDetailsForm;