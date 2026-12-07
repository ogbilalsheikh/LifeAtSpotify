import React from "react";
import OurTeam1 from "../assets/OurTeam1.png";
import OurTeam2 from "../assets/OurTeam2.png";

const OneTeam = () => {
  return (
    <>
     <section className="grid grid-cols-1 md:grid-cols-2 gap-1 p-2">

  <div className="h-[400px] md:h-[500px] rounded-2xl overflow-hidden">
    <img
      src={OurTeam1}
      alt=""
      className="w-full h-full object-cover"
    />
  </div>

  <div className="h-[340px] md:h-[500px] bg-[#19B653] rounded-2xl p-5 flex flex-col justify-between">

    <h1 className="text-2xl font-bold">
      One Team, Together
    </h1>

    <p className="text-sm leading-5">
      Our culture is built on the energy of being together. Through our
      Work From Anywhere program, we lean into flexibility that respects
      your role and expertise, while purposefully championing the magic
      of in-person collaboration. Our global offices are more than just
      workspaces; they are collaborative hubs intentionally designed for
      high-speed execution and the 'no borders' brainstorming that
      happens when brilliant minds collide in real time. We show up for
      each other because we know that our collective intelligence is
      Spotify’s greatest competitive advantage.
    </p>

  </div>

  <div className="h-[340px] md:h-[500px] bg-[#19B653] rounded-2xl p-5 flex flex-col justify-between">

    <h1 className="text-2xl font-bold">
      Our Mindset: Make It Happen
    </h1>

    <p className="text-sm leading-5">
      We don’t just anticipate the future; we create it. This requires a
      level of synchronization and shared purpose that is best nurtured
      through presence and collaboration. We provide a world-class
      environment designed for those who are passionate about our
      mission and eager to leave a legacy. In return, we look for
      bandmates who are 'all in'—ready to contribute to a
      high-performing culture where every voice helps us play to win.
    </p>

  </div>

  <div className="h-[400px] md:h-[500px] rounded-2xl overflow-hidden">
    <img
      src={OurTeam2}
      alt=""
      className="w-full h-full object-cover"
    />
  </div>

</section>
    </>
  );
};

export default OneTeam;
