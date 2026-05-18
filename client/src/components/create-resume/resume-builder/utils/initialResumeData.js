export const initialResumeData = {
  personal: {
    fullName: "Sebastian Bennett",

    jobTitle: "Full Stack Developer",

    email: "sebastian.dev@gmail.com",

    phone: "+91 98765 43210",

    location: "Dehradun, India",

    linkedin: "linkedin.com/in/sebastian-bennett",

    website: "sebastiandev.vercel.app",
  },

  summary:
    "Passionate Full Stack Developer with experience building scalable web applications and responsive user interfaces using modern technologies like React, Node.js, Express, and MongoDB. Skilled in building clean UI/UX experiences, REST APIs, and performant frontend architectures.",

  experience: [
    {
      company: "CodeCraft Technologies",

      role: "Frontend Developer",

      location: "Bengaluru, India",

      startDate: "2024-01",

      endDate: "",

      description:
        "Developed responsive web applications using React and Tailwind CSS. Collaborated with backend teams to integrate APIs and improved accessibility and performance across devices.",
    },

    {
      company: "NextWave Solutions",

      role: "Web Development Intern",

      location: "Remote",

      startDate: "2023-05",

      endDate: "2023-12",

      description:
        "Built reusable UI components and optimized responsiveness for client projects while assisting in debugging and implementing modern design systems.",
    },
  ],

  education: [
    {
      institution: "Graphic Era University",

      degree: "Bachelor of Technology",

      field: "Computer Science Engineering",

      location: "Dehradun, India",

      startDate: "2022-08",

      endDate: "2026-06",

      grade: "8.7 CGPA",

      description:
        "Focused on software engineering, cloud computing, data structures & algorithms, and full stack development while building multiple real-world projects.",
    },

    {
      institution: "Scholars Home Senior Secondary School",

      degree: "Higher Secondary Education",

      field: "Physics, Chemistry & Mathematics",

      location: "Dehradun, India",

      startDate: "2020-04",

      endDate: "2022-03",

      grade: "92%",

      description:
        "Actively participated in technical and coding activities while maintaining strong academic performance.",
    },
  ],

  skills: {
    simple: [
      "React.js",
      "JavaScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Git",
      "REST APIs",
      "Responsive Design",
    ],

    categorized: [
      {
        title: "Frontend",

        skills: ["React.js", "HTML", "CSS", "Tailwind CSS", "JavaScript"],
      },

      {
        title: "Backend",

        skills: ["Node.js", "Express.js", "MongoDB", "REST APIs"],
      },

      {
        title: "Tools",

        skills: ["Git", "GitHub", "Vercel", "Postman"],
      },
    ],
  },

  projects: [
    {
      title: "AI Resume Builder",

      techStack: ["React", "Tailwind CSS", "Node.js"],

      liveLink: "https://airesumebuilder.vercel.app",

      githubLink: "https://github.com/sebastian/ai-resume-builder",

      description:
        "Built an AI-powered resume builder featuring dynamic resume templates, live preview, ATS-friendly resume generation, and responsive resume editing workflows.",
    },

    {
      title: "DevConnect",

      techStack: ["MERN Stack", "JWT", "Socket.io"],

      liveLink: "https://devconnect-app.vercel.app",

      githubLink: "https://github.com/sebastian/devconnect",

      description:
        "Created a developer networking platform with authentication, profile management, real-time messaging, and responsive dashboard interfaces.",
    },
  ],
};
