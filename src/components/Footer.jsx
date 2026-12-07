import { useRef } from "react";
import gsap from "gsap";

const Footer = () => {
  const footerData = [
    {
      title: "COMMUNITIES",
      links: ["Creators", "Developers", "Artists", "Engineering", "Research"],
    },
    {
      title: "STAY UPDATED",
      links: ["Instagram", "LinkedIn", "Twitter", "YouTube"],
    },
    {
      title: "CAREER",
      links: ["The Way We Play", "Students", "How We Hire", "All Jobs"],
    },
    {
      title: "REPORTS",
      links: ["Equity and Impact Report 2025", "UK Gender Pay Report 2025"],
    },
  ];
  const circleRef = useRef(null);

  const handleMouseEnter = () => {
    gsap.to(circleRef.current, {
      rotation: 360,
      duration: 5,
    ease: "none",
    repeat: -1
    });
  };
  const handleMouseLeave = () => {
  gsap.killTweensOf(circleRef.current);

  gsap.to(circleRef.current, {
    rotation: 50,
    duration: 1,
    ease: "power2.out",
  });
};
  return (
    <footer className="bg-black text-white px-2 pt-16 pb-3">
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 mb-2">
        <div
          ref={circleRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="w-[280px] h-[280px] md:w-[320px] md:h-[320px] rounded-full bg-[#8ABAF5] flex items-center justify-center cursor-pointer"
        >
          <h1 className="text-black text-[42px] font-extrabold leading-[0.9] -rotate-[38deg]">
            Good?
            <br />
            Sound.
          </h1>
        </div>

        <div className="bg-[#8ABAF5] text-black rounded-[20px] p-7 flex items-center min-h-[200px] lg:mt-auto">
          <p className="text-[17px] md:text-[18px] leading-[1.5] max-w-[300px]">
            Get to know our hiring process before you apply or find answers to
            any lingering questions, right here, right now.
          </p>
        </div>

        <div className="flex flex-col justify-end gap-2">
          {["Start Your Journey", "Read our FAQ"].map((item) => (
            <a
              href="#"
              key={item}
              className="bg-white text-black rounded-full min-h-[88px] px-8 flex items-center justify-between group overflow-hidden transition-all duration-500 hover:bg-[#8ABAF5]"
            >
              <h2 className="text-[20px] md:text-[22px] font-extrabold max-w-[180px] leading-[1.1]">
                {item}
              </h2>

              <span className="relative shrink-0 w-[58px] h-[58px] bg-black rounded-full flex items-center justify-center text-white overflow-hidden">
                <span className="absolute text-[36px] transition-transform duration-500 group-hover:translate-x-12">
                  →
                </span>

                <span className="absolute text-[36px] -translate-x-12 transition-transform duration-500 group-hover:translate-x-0">
                  →
                </span>
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Footer Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        {footerData.map((item) => (
          <div
            key={item.title}
            className="bg-[#1B1B1B] hover:bg-[#262626] rounded-[22px] min-h-[280px] p-7 flex flex-col justify-between transition-colors duration-500"
          >
            <h3 className="text-[13px] font-medium tracking-wide">
              {item.title}
            </h3>

            <ul className="flex flex-col gap-2 mt-12">
              {item.links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-[14px] text-[#C6C6C6] hover:text-[#8ABAF5] transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* Bottom Copyright */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5 pt-4">
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[13px] text-[#C6C6C6]">
          <span>© 2026 Spotify AB.</span>
          <a href="#" className="hover:text-white">
            Legal
          </a>
          <a href="#" className="hover:text-white">
            Privacy center
          </a>
          <a href="#" className="hover:text-white">
            Privacy policy
          </a>
          <a href="#" className="hover:text-white">
            AI Notice
          </a>
          <a href="#" className="hover:text-white">
            About ads
          </a>
        </div>

        {/* Back To Top */}
        <a
          href="#top"
          className="w-[38px] h-[38px] shrink-0 bg-white text-black rounded-full flex items-center justify-center text-[24px] hover:bg-[#8ABAF5] transition-colors duration-300"
        >
          ↑
        </a>
      </div>
    </footer>
  );
};

export default Footer;
