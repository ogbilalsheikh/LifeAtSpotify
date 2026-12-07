import Image from "../assets/Hero.png";
import AiPower from "../components/AiPower";
import BuildTheFuture from "../components/BuildTheFuture";
import Cards from "../components/Cards";
import CreamBox from "../components/CreamBox";
import Footer from "../components/Footer";
import LifeAtSpotify from "../components/LifeAtSpotify";
import OneTeam from "../components/OneTeam";
import PlayToWin from "../components/PlayToWin";
import Reimagining from "../components/Reimagining";

const Home = () => {
  return (
    <section className="py-2">
      <div
        className="relative w-[98%] mx-auto h-[400px] sm:h-[350px] md:h-[450px] lg:h-[600px] rounded-[25px] bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.7), rgba(0,0,0,0.3), transparent), url(${Image})`,
        }}
      >
        <div className="absolute bottom-6 sm:bottom-8 md:bottom-20 left-1/2 -translate-x-1/2 text-white w-[90%] sm:w-[90%] md:w-[65%] lg:w-[55%] text-center flex flex-col gap-3 md:gap-5 items-center">
          <div className="tracking-[-1.5px]">
            <h1 className="font-extrabold text-[26px] sm:text-[32px] md:text-[42px] lg:text-[50px] leading-[0.85]">
              Our 3 Values — The Bassline
            </h1>
          </div>

          <p className="font-medium text-[12px] sm:text-[14px] md:text-[16px] lg:text-[18px] leading-relaxed">
            These values are the foundation of everything we do. They're our
            bassline—the constant rhythm that keeps us in sync while we
            improvise and innovate.
          </p>
        </div>
      </div>
      <Cards />
      <PlayToWin />
      <div id="the-way-we-play">
        <LifeAtSpotify heading={"LIFE AT SPOTIFY * The Way We Play"} />
      </div>
      <OneTeam />
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1 px-2">
        <CreamBox />
        <CreamBox />
        <CreamBox />
      </section>
      <LifeAtSpotify heading={"Be Bold, Be Different"} />
      <AiPower />
      <BuildTheFuture />
      <Reimagining />
      <Footer />
    </section>
  );
};

export default Home;

