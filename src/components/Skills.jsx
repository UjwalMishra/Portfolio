import SkillBox from "./SkillBox";

const Skills = () => {
  const Languages = [
    {
      name: "C++",
      icon: <img className="w-[30px] h-[30px]" src="cpp.svg" alt="" />,
    },
    {
      name: "JavaScript",
      icon: <img className="w-[30px] h-[30px]" src="Javascript.svg" alt="" />,
    },
    {
      name: "TypeScript",
      icon: <img className="w-[30px] h-[30px]" src="Typescript.svg" alt="" />,
    },
    {
      name: "SQL",
      icon: <img className="w-[30px] h-[30px]" src="sql.svg" alt="" />,
    },
  ];

  const Frameworks = [
    {
      name: "Node.js",
      icon: <img className="w-[30px] h-[30px]" src="Nodejs.svg" alt="" />,
    },
    {
      name: "React.js",
      icon: <img className="w-[30px] h-[30px]" src="react.svg" alt="" />,
    },
    {
      name: "Express.js",
      icon: (
        <img className="w-[30px] h-[30px]" src="ExpressjsLight.svg" alt="" />
      ),
    },
    {
      name: "Zod",
      icon: <img className="w-[30px] h-[30px]" src="Zod.svg" alt="" />,
    },
    {
      name: "Tailwind CSS",
      icon: <img className="w-[30px] h-[30px]" src="Tailwind.svg" alt="" />,
    },
  ];

  const Databases = [
    {
      name: "MySQL",
      icon: <img className="w-[30px] h-[30px]" src="MySQL.svg" alt="" />,
    },
    {
      name: "MongoDB",
      icon: <img className="w-[30px] h-[30px]" src="Mongodb.svg" alt="" />,
    },
    {
      name: "PostgreSQL",
      icon: <img className="w-[30px] h-[30px]" src="Postgresql.svg" alt="" />,
    },
  ];

  const Others = [
    {
      name: "Git",
      icon: <img className="w-[30px] h-[30px]" src="git.svg" alt="" />,
    },
    {
      name: "GitHub",
      icon: <img className="w-[30px] h-[30px]" src="Github.svg" alt="" />,
    },
    {
      name: "Postman",
      icon: <img className="w-[30px] h-[30px]" src="postman.svg" alt="" />,
    },
  ];

  return (
    <div className="mt-4 w-full">
      <h2 className="text-[24px] font-bold font-serif">Skills</h2>
      <div className="mt-2 h-[1px] w-full bg-gray-300"></div>

      <div className="w-fit max-w-full">
        {/* languages */}
        <div className="flex flex-wrap gap-2 hover:cursor-pointer mt-4">
          {Languages.map((val, idx) => (
            <SkillBox key={idx} name={val.name} icon={val.icon} />
          ))}
        </div>
        {/* frameworks */}
        <div className="flex flex-wrap gap-2 hover:cursor-pointer mt-4">
          {Frameworks.map((val, idx) => (
            <SkillBox key={idx} name={val.name} icon={val.icon} />
          ))}
        </div>
        {/* databases */}
        <div className="flex flex-wrap gap-2 hover:cursor-pointer mt-4">
          {Databases.map((val, idx) => (
            <SkillBox key={idx} name={val.name} icon={val.icon} />
          ))}
        </div>
        {/* others */}
        <div className="flex flex-wrap gap-2 hover:cursor-pointer mt-4">
          {Others.map((val, idx) => (
            <SkillBox key={idx} name={val.name} icon={val.icon} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
