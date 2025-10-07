import "./App.css";
import Acheivements from "./components/Achievements";
import Connect from "./components/Connect";
import Education from "./components/Education";
import FluidCursor from "./components/FluidCursor";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Loader from "./components/Loader";
import Projects from "./components/Projects";
import Skills from "./components/Skills";

function App() {
  return (
    <Loader>
      <div className="w-full h-full flex justify-center relative">
        <div className="fixed inset-0 -z-10 pointer-events-none">
          <FluidCursor />
        </div>

        {/* Right-side connect icons */}
        <div className="absolute right-0 z-[1000] ">
          <Connect />
        </div>

        {/* Main content wrapper */}
        <div className="max-w-[50rem] w-[50rem] z-[100] bg-white p-2">
          <div className="mt-8 z-50">
            <Header />
            <div className="mt-2 h-[1px] w-full bg-gray-300"></div>

            <Skills />

            <Projects />

            <Education />

            <Acheivements />

            <Footer />
          </div>
        </div>
      </div>
    </Loader>
  );
}

export default App;
