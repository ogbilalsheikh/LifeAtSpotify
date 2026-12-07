import React from "react";

const LifeAtSpotify = ({heading}) => {
  return (
    <section className="w-full overflow-hidden py-6">
      <div className="flex w-max animate-marquee">
        {[1, 2, 3, 4].map((item) => (
          <h1
            key={item}
            className="text-5xl md:text-7xl font-extrabold whitespace-nowrap px-8 text-white"
          >
            {heading}
          </h1>
        ))}
      </div>
    </section>
  );
};

export default LifeAtSpotify;