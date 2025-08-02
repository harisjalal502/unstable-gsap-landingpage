import Button from "@/src/components/Button";
import Container from "@/src/components/Container";
import Prompt from "@/src/components/Prompt";
import Media from "@/src/components/Media";
import { HERO, MEDIA_CONTENT, MEDIA_KEYS } from "@/src/content";

export default function Hero() {
  return (
    <section
      data-gsap="section"
      data-flip-hero="section"
      className={"relative z-20 h-screen overflow-hidden"}
    >
      <Container
        className={"relative h-full py-32 max-md:max-h-svh max-md:py-20"}
      >
        <div className={"flex h-full flex-col justify-between gap-32"}>
          <div data-flip-hero={"init-container"} className={"flex-1"}>
            <div
              data-flip-hero="item"
              className={"relative size-full p-40 max-md:p-24"}
            >
              <div
                data-flip-hero="bg"
                className={
                  "absolute inset-0 overflow-hidden rounded-3xl brightness-30"
                }
              >
                {/* Video background */}
                {/*<Video*/}
                {/*  autoPlay*/}
                {/*  className={"rounded-13 size-full object-cover"}*/}
                {/*  src={[*/}
                {/*    "/videos/hero/hero.mp4",*/}
                {/*    "/videos/generations/square_5.mp4",*/}
                {/*    "/videos/generations/horizontal_3.mp4",*/}
                {/*    "/videos/generations/horizontal_2.mp4",*/}
                {/*  ]}*/}
                {/*/>*/}

                {MEDIA_KEYS.map((key) => (
                  <Media
                    key={"hero-media-" + key}
                    className="size-full"
                    {...MEDIA_CONTENT[key].hero.media}
                    contentType={key}
                  />
                ))}
              </div>

              <div
                className={"relative w-full max-w-700"}
                data-flip-hero="hide-el"
              >
                <div
                  data-hero="load"
                  className={"opacity-100 blur-none duration-700"}
                >
                  {/* <p className={"text-body-m mb-16 font-medium text-white/70"}>
                    Diffusion Beyond Imagination
                  </p> */}
                  <h1
                    className={
                      "text-display text-[3rem] font-[500] max-md:text-[2.25rem]"
                    }
                  >
                    {HERO.title}
                  </h1>
                </div>
              </div>
            </div>
          </div>

          <div data-hero="load">
            <div
              className={
                "grid grid-cols-[0.5fr_1.5fr_0.5fr] items-center gap-80 max-lg:gap-40 max-md:grid-cols-2"
              }
            >
              <img
                src="/logo.webp"
                alt="UnstableML"
                className="block h-60 w-auto object-contain max-md:order-2"
              />

              <Prompt className={"max-md:order-1 max-md:col-span-2"} />

              <Button
                size={"l"}
                className={
                  "min-w-200 justify-center justify-self-end max-md:order-3"
                }
              >
                {HERO.buttonText}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
