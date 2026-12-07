
import React from "react";
import PlayToWiin from "../assets/PlayToWiin.png";

const PlayToWin = () => {
  return (
    <section className="flex flex-col md:flex-row gap-3 px-2">

      <div className="w-full md:w-1/2 h-[350px] sm:h-[450px] md:h-screen md:sticky md:top-0 shrink-0 rounded-2xl relative overflow-hidden">

        <img
          src={PlayToWiin}
          className="w-full h-full object-cover"
          alt="Play to Win"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

      </div>

      <div className="w-full md:w-1/2 flex flex-col gap-3">

        <div className="w-full min-h-[350px] sm:min-h-[400px] md:h-[500px] shrink-0 bg-green-500 rounded-2xl flex flex-col justify-between p-5 sm:p-7 md:p-[30px]">

          <div>
            <h1 className="font-extrabold text-[26px] sm:text-[30px] md:text-[34px]">
              Play to Win
            </h1>
          </div>

          <div>
            <p className="text-[15px] sm:text-[16px] md:text-[17px] text-gray-900 leading-relaxed">
              Growth happens through delivering real impact. Your career here
              will be defined by the difference you make, the problems you
              solve, how you move our strategy forward and strengthen Spotify as
              one team.
            </p>
          </div>

        </div>

        <div className="w-full min-h-[110px] sm:min-h-[120px] md:h-[130px] shrink-0 bg-green-500 rounded-2xl flex items-center px-5 sm:px-7 md:px-[30px] py-5">

          <p className="text-[15px] sm:text-[16px] md:text-[17px] text-gray-900 leading-relaxed">
            <span className="font-semibold">Impact over activity </span>
            — We measure success by outcomes, not hours.
          </p>

        </div>

        <div className="w-full min-h-[110px] sm:min-h-[120px] md:h-[130px] shrink-0 bg-green-500 rounded-2xl flex items-center px-5 sm:px-7 md:px-[30px] py-5">

          <p className="text-[15px] sm:text-[16px] md:text-[17px] text-gray-900 leading-relaxed">
            <span className="font-semibold">Growth through challenge </span>
            — The best development comes from real work.
          </p>

        </div>

        <div className="w-full min-h-[110px] sm:min-h-[120px] md:h-[130px] shrink-0 bg-green-500 rounded-2xl flex items-center px-5 sm:px-7 md:px-[30px] py-5">

          <p className="text-[15px] sm:text-[16px] md:text-[17px] text-gray-900 leading-relaxed">
            <span className="font-semibold">Win together </span>
            — Individual excellence fuels collective success.
          </p>

        </div>

      </div>

    </section>
  );
};

export default PlayToWin;
