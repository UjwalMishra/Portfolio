import { Chrono } from "react-chrono";

const EducationDetails = [
  {
    title: "Aug 2022 – June 2026",
    cardTitle: "Guru Nanak Dev University, Amritsar",
    cardSubtitle: "B.Tech CSE",
    cardDetailedText: "CGPA: 8.61/10",
  },
  {
    title: "March 2020 – Feb 2021",
    cardTitle: "SSSS Khalsa Senior Secondary School",
    cardSubtitle: "Senior Secondary",
    cardDetailedText: "Percentage: 88.6%",
  },
  {
    title: "March 2019 – Feb 2020",
    cardTitle: "Vishav Public School",
    cardSubtitle: "High School",
    cardDetailedText: "Percentage: 91.3%",
  },
];

const Education = () => {
  return (
    <div className="w-full mx-auto mt-4 select-none">
      <h2 className="text-[24px] font-bold font-serif">Education</h2>
      <div className="mt-2 h-[1px] w-full bg-gray-300"></div>

      <div className="mt-4 chrono-container">
        <Chrono
          items={EducationDetails}
          mode="VERTICAL_ALTERNATING"
          hideControls
          disableToolbar
          cardHeight={120}
          cardWidth={600}
          theme={{
            primary: "#364153",
            secondary: "#f3f4f6",
            cardBgColor: "#ffffff",
            cardForeColor: "#000000",
            titleColor: "#000000",
          }}
        />
      </div>

      <style>{`
        .chrono-container * {
          color: black !important;
        }
      `}</style>
    </div>
  );
};

export default Education;
