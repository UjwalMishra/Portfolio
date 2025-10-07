import { FiLink } from "react-icons/fi";

const Header = () => {
  return (
    <div className="flex flex-col sm:flex-row justify-between select-none p-4 sm:p-0">
      {" "}
      <div className="flex flex-col items-center sm:flex-row sm:items-start mb-4 sm:mb-0">
        {" "}
        <div className="mb-4 sm:mb-0 sm:mr-4">
          {" "}
          <img
            src="MyPP.jpg"
            width={75}
            height={75}
            className="rounded-full border border-gray-200"
            alt="Profile"
          />
        </div>
        <div className="flex flex-col justify-center items-center sm:items-start text-center sm:text-left">
          <div className="font-semibold text-[20px] font-serif tracking-[0.05em] mb-1">
            {" "}
            UJWAL MISHRA
          </div>
          <div className="text-gray-600 font-medium text-sm sm:text-base">
            {" "}
            Software Engineer | Full Stack Developer
          </div>
        </div>
      </div>
      <div className="flex items-center justify-center sm:justify-end text-[14px]">
        {" "}
        <a
          href="https://drive.google.com/file/d/1Bs_OkkoFk6xxAbb0Er9oRy9vj9-7HEn5/view?usp=sharing"
          target="_blank"
          rel="noopener noreferrer" // Added for security best practices
          className="text-gray-600 font-medium hover:text-dark hover:scale-105 transition-all duration-100 ease-in flex items-center gap-1 "
        >
          <div className="hover:scale-105">Resume</div>
          <div className=" hover:scale-125">
            <FiLink />
          </div>
        </a>
      </div>
    </div>
  );
};

export default Header;
