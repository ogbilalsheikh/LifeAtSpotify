
import React from "react";

const AiPower = () => {
  return (
    <section className="bg-orange-500 p-6 sm:p-8 md:p-10 lg:p- mx-2 sm:mx-3 md:mx-4 my-5 sm:my-7 rounded-[20px] min-h-[280px] sm:min-h-[340px] md:min-h-[400px] flex items-center justify-center">

      <div className="flex flex-col gap-7 sm:gap-8 md:gap-10 justify-center items-center w-full">

        <div className="text-center">
          <h1 className="text-[20px] sm:text-[30px] md:text-[40px] lg:text-[50px] font-extrabold leading-none">
            AI: Powering Your
          </h1>

          <h1 className="text-[20px] sm:text-[30px] md:text-[40px] lg:text-[50px] font-extrabold leading-none">
            Potential
          </h1>
        </div>

        <div className="max-w-[650px]">
          <p className="leading-relaxed text-center text-[14px] sm:text-[16px] md:text-[18px] text-gray-800">
            AI is woven into everything we do at Spotify: how we
            learn, how we build, and how we help bring creativity
            to the world.
          </p>
        </div>

      </div>
    </section>
  );
};

export default AiPower;
