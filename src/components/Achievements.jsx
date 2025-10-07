const Acheivements = () => {
  const achievings = [
    {
      title: "400+ DSA Problems Solved",
      description:
        "Practiced algorithmic problem-solving on platforms like LeetCode and GFG, strengthening logic and coding speed.",
    },
    {
      title: "Web Dev Seminar Speaker",
      description:
        "Conducted 4 seminars on full-stack development for 100+ junior students, mentoring and guiding them in tech.",
    },
    {
      title: "Hackathon Participant",
      description:
        "Competed in hackathons including HackMol at NIT Jalandhar, collaborating and building solutions under time limits.",
    },
    {
      title: "Tech Society Organizer",
      description:
        "Organized coding events and a college-level hackathon as an active member of the tech society.",
    },
  ];

  return (
    <div className="mt-4 select-none">
      <h2 className="text-[24px] font-bold font-serif">Achievements</h2>
      <div className="mt-2 h-[1px] w-full bg-gray-300"></div>

      <div>
        {achievings.map((achieve, index) => (
          <div key={index} className="mt-4">
            <div className="hover:-translate-y-0.5">
              <div className="font-semibold text-[16px] mb-1">
                #{achieve.title}
              </div>
              <div className="text-[14px] text-gray-500 text-justify ml-2">
                {achieve.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Acheivements;
