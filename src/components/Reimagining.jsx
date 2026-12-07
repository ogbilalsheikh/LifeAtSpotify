import Reimage from "../assets/Reimage.png";

const Reimagining = () => {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-2 px-2 py-2">
      <div className="flex flex-col gap-2">
        <div className="bg-[#FF713D] rounded-[25px] p-7 md:p-8 flex flex-col justify-between min-h-[400px]">
          <h1 className="text-[28px] md:text-[32px] font-extrabold tracking-tight text-black">
            Reimagining our future
          </h1>

          <p className="text-[15px] md:text-[16px] leading-[1.5] text-black max-w-[480px]">
            At Spotify, we believe in the power of impact. We use our influence
            to elevate underrepresented creators, champion civic engagement, and
            practice responsible storytelling to shape a better future for
            society. From racial equity to climate action, we're committed to
            being part of the solution for both people and the planet. Learn
            more about our work at about.spotify.com.
          </p>
        </div>

        <a
          href="#"
          className="bg-[#FF713D] rounded-full px-8 py-4 flex items-center justify-between group hover:bg-purple-400 transition-colors duration-300"
        >
          <h2 className="text-[21px] font-extrabold text-black">
            About Spotify
          </h2>

          <span className="relative w-[58px] h-[58px] bg-black rounded-full flex items-center justify-center text-white overflow-hidden">
            <span className="absolute text-[38px] font-light transition-transform duration-500 group-hover:translate-x-12">
              →
            </span>

            <span className="absolute text-[38px] font-light -translate-x-12 transition-transform duration-500 group-hover:translate-x-0">
              →
            </span>
          </span>
        </a>
      </div>

      <div className="h-[400px] lg:h-full min-h-[400px] overflow-hidden rounded-[25px]">
        <img
          src={Reimage}
          alt="Reimagining our future"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
};

export default Reimagining;
