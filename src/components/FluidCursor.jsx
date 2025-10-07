"use client";
import { useEffect } from "react";
import fluidCursor from "../hooks/useFluidCursor";

const FluidCursor = () => {
  useEffect(() => {
    fluidCursor();
  }, []);

  return (
    <div className="fixed top-0 left-0 z-0 pointer-events-none inset-0">
      <canvas id="fluid" className="w-screen h-screen -z-10" />
    </div>
  );
};

export default FluidCursor;
