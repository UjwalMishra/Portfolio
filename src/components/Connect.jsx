import { useState } from "react";
import { FiMail } from "react-icons/fi";
import { FaLinkedin, FaGithub } from "react-icons/fa";
import { RiTwitterXLine, RiArrowUpSLine } from "react-icons/ri";

const Connect = () => {
  const [open, setOpen] = useState(false);

  const links = [
    {
      href: "mailto:ujwalcse01@gmail.com",
      icon: FiMail,
      hoverColor: "hover:text-blue-600",
    },
    {
      href: "https://www.linkedin.com/in/ujwalmishra",
      icon: FaLinkedin,
      hoverColor: "hover:text-blue-700",
    },
    {
      href: "https://github.com/UjwalMishra",
      icon: FaGithub,
      hoverColor: "hover:text-gray-900",
    },
    {
      href: "https://x.com/mishrax_",
      icon: RiTwitterXLine,
      hoverColor: "hover:text-blue-500",
    },
  ];

  return (
    <>
      {/* Desktop / Laptop icons (always visible on lg+) */}
      <div className="hidden lg:flex fixed bottom-8 right-8 flex-col space-y-5 z-[100]">
        {links.map((link, i) => {
          const Icon = link.icon;
          return (
            <a
              key={i}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`text-3xl text-gray-800 ${link.hoverColor} transition-transform duration-300 transform hover:scale-125 hover:rotate-12`}
            >
              <Icon />
            </a>
          );
        })}
      </div>

      {/* Mobile + Tablet toggle (visible below lg) */}
      <div className="lg:hidden fixed bottom-5 right-5 flex flex-col items-center z-[100]">
        {open && (
          <div className="flex flex-col space-y-4 mb-2 items-center">
            {links.map((link, i) => {
              const Icon = link.icon;
              return (
                <a
                  key={i}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-3xl text-gray-800 ${link.hoverColor} transition-transform duration-300 transform hover:scale-125 hover:rotate-12`}
                >
                  <Icon />
                </a>
              );
            })}
          </div>
        )}
        <button
          onClick={() => setOpen(!open)}
          className="bg-gray-800 text-white p-3 rounded-full shadow-lg text-2xl hover:bg-gray-700 transition-colors"
        >
          {open ? <RiArrowUpSLine /> : "✎"}
        </button>
      </div>
    </>
  );
};

export default Connect;
