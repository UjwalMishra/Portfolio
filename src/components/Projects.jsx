import ProjectBox from "./ProjectBox";

const Projects = () => {
  const MainProject = [
    {
      id: 1,
      title: "SIM",
      desc: `1. Architected a full-stack invoice management system to automate data extraction, reducing manual   processing time by an estimated 95%.
      2. Integrated the Gmail and Google Sheets APIs for secure, permission-based access to user data.
      3. Used Gemini to achieve over 90% accuracy in extracting key-value pairs from unstructured PDF invoices.
      4. Implemented a Cron-based scheduler for daily background job processing, ensuring financial data stays  consistently up-to-date.`,
      techStack: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Google APIs",
        "Gemini",
        "Cron Scheduler",
      ],
      liveLink: "",
      gitHubLink: "https://github.com/UjwalMishra/SIM-Smart_Invoice_Management",
    },
    {
      id: 2,
      title: "Keep It",
      desc: `1. Developed a second-brain web application to serve as a centralized hub for users to capture, organize,  and retrieve digital content from various sources.
      2. Engineered dynamic features like categorization, tagging, and filtering to help users locate saved content in  seconds.
      3. Implemented a sharing feature allowing users to generate public links and share their content collections.`,
      techStack: [
        "React.js",
        "TypeScript",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
        "JWT Auth",
      ],
      liveLink: "https://keep-it-omega.vercel.app/",
      gitHubLink: "https://github.com/UjwalMishra/Keep-It",
    },
    {
      id: 3,
      title: "Code Sphere",
      desc: `1. Designed and deployed a full-stack educational platform providing structured learning paths and curated resources for aspiring developers.
2. Integrated YouTube video recommendations and detailed blogs with secure role-based access and API protection.
3. Utilized Cloudinary for efficient and secure image storage.`,
      techStack: [
        "Node.js",
        "Express.js",
        "EJS",
        "JWT",
        "Cloudinary",
        "MongoDB",
      ],
      liveLink: "https://code-sphere-xi.vercel.app/",
      gitHubLink: "https://github.com/UjwalMishra/Code-Sphere",
    },
  ];

  return (
    <div className="mt-4">
      <h2 className="text-[24px] font-bold font-serif select-none">Projects</h2>
      <div className="mt-2 h-[1px] w-full bg-gray-300"></div>

      <div className="w-fit">
        {/* Projects  */}
        <div className="flex flex-col gap-2 hover:cursor-pointer">
          {MainProject.map((val) => {
            return (
              <ProjectBox
                key={val.id}
                title={val.title}
                desc={val.desc}
                techstack={val.techStack}
                githubURL={val.gitHubLink}
                liveURL={val.liveLink}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Projects;
