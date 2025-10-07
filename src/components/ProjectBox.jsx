import { IoIosLink } from "react-icons/io";

const ProjectBox = ({ title, desc, techstack, githubURL, liveURL }) => {
  return (
    <div className="border border-gray-300 shadow flex flex-col items-center mt-4 hover:translate-x-2 duration-200 ease-in  hover:shadow-md">
      <div className="p-6">
        <div className="flex justify-between">
          {/* title  */}
          <div className="text-[18px] font-semibold">{title}</div>

          {/* link  */}
          <div className="flex flex-wrap gap-2">
            {liveURL && (
              <div className="border border-gray-400 rounded-md px-2  hover:scale-105 hover:skew-2 ">
                <a
                  target="_blank"
                  className="font-medium flex justify-center items-center gap-1"
                  href={liveURL}
                >
                  <div className="hover:scale-125">
                    <IoIosLink />
                  </div>
                  Visit
                </a>
              </div>
            )}
            <div className="border border-gray-400 rounded-md px-2  hover:scale-105  hover:skew-2">
              <a
                target="_blank"
                className="font-medium flex gap-1 justify-center items-center"
                href={githubURL}
              >
                <img className="hover:scale-125" src="Github.svg" alt="" />
                Code
              </a>
            </div>
          </div>
        </div>

        {/* desc  */}
        <div className="mt-2 whitespace-pre-line text-gray-600">{desc}</div>
      </div>

      <div className="mt-2 h-[1px] w-[95%] bg-gray-300"></div>

      {/* techstack  */}
      <div className="flex flex-wrap gap-2 m-2">
        {techstack.map((tech, i) => (
          <span
            key={i}
            className="text-[11px] shadow font-medium border border-gray-300 text-gray-600 px-3 py-1.5 rounded-full transition-all duration-300 hover:scale-110 hover:bg-gray-800 hover:text-white hover:border-gray-800 hover:shadow-md cursor-default hover:drop-shadow-xl/25"
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ProjectBox;
