// pages/index.jsx
import Hero from "@/src/components/sections/Hero";
import SecondScreen from "@/src/components/sections/SecondScreen";
import Container from "@/src/components/Container";
import Video from "@/src/components/Video";
import Slider from "@/src/components/Slider";
import HomeClient from "@/src/components/client/HomeClient";
import PrimaryContent from "@/src/components/sections/PrimaryContent";
import CTA from "@/src/components/sections/CTA";

export default function Home() {
  return (
    <div>
      <div
        data-gsap="container"
        className={"relative h-screen overflow-hidden"}
      >
        {/*<Grid />*/}

        <div
          data-flip-nav="container"
          className={"absolute top-80 left-[50%] z-1 translate-x-[-50%]"}
        ></div>

        <Hero />

        <SecondScreen />

        <PrimaryContent />

        <div
          data-gradient
          className="absolute bottom-[-25%] left-[50%] -z-1 flex h-500 w-500 translate-x-[-50%] items-center justify-center overflow-hidden opacity-0 blur-[100px] max-md:bottom-[-15%] max-md:h-250 max-md:w-250"
        >
          <div
            className="absolute h-500 w-500"
            style={{
              animation: "colorfulBg 8s infinite linear",
              background:
                "conic-gradient(from 0deg, #08f, #f60, #bbffa1, #4c00ff, #ab2666, #09f)",
            }}
          />
        </div>

        <section
          data-section={"slider"}
          className={
            "slider absolute inset-0 z-2 bg-black [clip-path:polygon(0%_100%,100%_100%,100%_100%,0%_100%)]"
          }
        >
          <div data-slider-content className={"h-full"}>
            <Slider />
          </div>
        </section>
      </div>

      <CTA />

      <HomeClient />
    </div>
  );
}
