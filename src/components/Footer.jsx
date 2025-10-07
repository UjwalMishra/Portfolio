import DecryptedText from "./DecryptedText";

const Footer = () => {
  return (
    <div className="text-[48px] mt-8 font-serif text-black">
      <div
        className="text-7xl sm:whitespace-nowrap text-center uppercase cursor-pointer mt-10 mb-5 transition-all duration-200 ease-in-out"
        style={{
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          color: "transparent",
          backgroundImage: "linear-gradient(rgb(0, 0, 0), rgb(255, 255, 255))",
        }}
      >
        <DecryptedText
          text="UJWAL MISHRA"
          speed={100}
          maxIterations={20}
          sequential={false}
          className="text-[48px] font-bold text-foreground"
          encryptedClassName="text-[48px] font-bold text-muted-foreground"
          animateOn="hover"
        />
      </div>
    </div>
  );
};

export default Footer;
