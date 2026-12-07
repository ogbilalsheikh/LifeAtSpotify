
import React from "react";

const Cards = () => {
  return (
    <section className="flex gap-2 px-[10px] py-[10px] overflow-x-auto md:overflow-x-visible [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">

      <div className="flex-[0_0_60%] sm:flex-[0_0_55%] md:flex-1 min-w-0 bg-purple-400 text-black rounded-[15px] py-[18px] px-[15px] md:py-[25px] md:px-[25px] flex flex-col gap-16 md:gap-24 justify-center">
        <h1 className="font-bold text-[22px] md:text-[30px] leading-none">
          One Team
        </h1>

        <p className="text-[13px] md:text-base leading-relaxed break-words">
          We believe in the power of alignment. One Team means breaking down
          silos, sharing context freely, and driving toward shared goals. When
          we win, we win together.
        </p>
      </div>

      <div className="flex-[0_0_60%] sm:flex-[0_0_55%] md:flex-1 min-w-0 bg-purple-400 text-black rounded-[15px] py-[18px] px-[15px] md:py-[25px] md:px-[25px] flex flex-col gap-16 md:gap-24 justify-center">
        <div>
          <h1 className="font-bold text-[22px] md:text-[30px] leading-[0.95]">
            Human
          </h1>
          <h1 className="font-bold text-[22px] md:text-[30px] leading-[0.95]">
            Judgment
          </h1>
        </div>

        <p className="text-[13px] md:text-base leading-relaxed break-words">
          Smart decisions and thoughtful risk-taking create lasting value.
          Human Judgment means we trust our people to make the right calls,
          learn from mistakes, and grow.
        </p>
      </div>

      <div className="flex-[0_0_60%] sm:flex-[0_0_55%] md:flex-1 min-w-0 bg-purple-400 text-black rounded-[15px] py-[18px] px-[15px] md:py-[25px] md:px-[25px] flex flex-col gap-16 md:gap-24 justify-center">
        <h1 className="font-bold text-[22px] md:text-[30px] leading-none">
          Make It Happen
        </h1>

        <p className="text-[13px] md:text-base leading-relaxed break-words">
          Bias toward action defines us. We don't wait for perfect conditions—we
          create them. Make It Happen is about execution, urgency, and
          delivering results that matter.
        </p>
      </div>

    </section>
  );
};

export default Cards;
