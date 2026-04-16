import React from "react";
import { ScaleLoader } from "react-spinners";

const Loading = () => {
  return (
    <div className="min-h-screen bg-[#f5f5f5] flex items-center justify-center relative overflow-hidden">

      {/* Background blur elements (same as your login) */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-black/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-black/3 rounded-full blur-3xl animate-pulse"></div>
      </div>

      {/* Loader Container */}
      <div className="flex flex-col items-center gap-8 z-10">

        {/* Logo (keeps branding consistent) */}
        <div className="flex items-center gap-3">
          <svg width="36" height="36" viewBox="0 0 40 40" fill="none">
            <path d="M0 0h20v20H0V0zm20 20h20v20H20V20z" fill="black"/>
          </svg>
          <span className="text-xl font-bold tracking-tight">NEXUS</span>
        </div>

        {/* Loader */}
        <ScaleLoader
          color="#000"
          height={40}
          width={4}
          radius={2}
          margin={3}
        />

        {/* Text */}
        <p className="text-gray-500 text-xs tracking-[0.3em] animate-pulse">
          LOADING..
        </p>
      </div>
    </div>
  );
};

export default Loading;