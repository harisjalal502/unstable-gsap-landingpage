import { Metadata } from "next";

import CreatorProgramClient from "@/src/components/client/CreatorProgramClient";

import FaqsModule from "@/src/components/pricing/faqs";
import Container from "@/src/components/Container";
import Button from "@/src/components/Button";
import Media from "@/src/components/Media";

import { CREATOR_PROGRAM } from "@/src/content";

export const metadata: Metadata = {
  title: "Create Program",
};

export default function CreatorProgramPage() {
  return (
    <>
      <section className={"relative pt-300 max-md:mb-200 max-md:pt-150"}>
        <Container className={"flex items-center justify-center"}>
          <div className={"w-full max-w-1000 text-center text-balance"}>
            <h1
              className={
                "text-[5rem] font-bold max-md:text-[4rem] max-md:leading-[1em]"
              }
              dangerouslySetInnerHTML={{
                __html: CREATOR_PROGRAM.hero.title,
              }}
            ></h1>

            {CREATOR_PROGRAM.hero.subtitle && (
              <p
                className={"text-body-m mt-32 max-md:mt-48"}
                dangerouslySetInnerHTML={{
                  __html: CREATOR_PROGRAM.hero.subtitle,
                }}
              ></p>
            )}

            {CREATOR_PROGRAM.hero.buttonText && (
              <Button size={"l"} className={"mx-auto mt-32 w-fit"}>
                {CREATOR_PROGRAM.hero.buttonText}
              </Button>
            )}
          </div>
        </Container>
      </section>

      <article>
        <Container>
          <div
            className={
              "flex h-screen items-center py-100 max-md:block max-md:h-auto max-md:py-0"
            }
            data-container
          >
            <div
              className={
                "relative flex items-center justify-between gap-80 text-balance max-md:block"
              }
            >
              <div
                data-video-container
                className={
                  "relative order-1 mb-48 aspect-video w-5/9 max-md:w-full"
                }
              >
                <Media
                  data-video={"1"}
                  className={"size-full"}
                  autoPlay
                  {...CREATOR_PROGRAM.frames[0].media!}
                />
                {/*<Media*/}
                {/*  data-video={"2"}*/}
                {/*  className={"!absolute inset-0 opacity-0 max-md:hidden"}*/}
                {/*  autoPlay*/}
                {/*  {...CREATOR_PROGRAM.frames[1].media}*/}
                {/*/>*/}
              </div>

              <div className={"flex-1"} data-creator-content="1">
                {CREATOR_PROGRAM.frames[0].title && (
                  <h2
                    className={"text-[2rem] leading-[1.11em]"}
                    dangerouslySetInnerHTML={{
                      __html: CREATOR_PROGRAM.frames[0].title,
                    }}
                  ></h2>
                )}

                {CREATOR_PROGRAM.frames[0].subtitle && (
                  <p
                    className={"text-body-m mt-24"}
                    dangerouslySetInnerHTML={{
                      __html: CREATOR_PROGRAM.frames[0].subtitle,
                    }}
                  ></p>
                )}

                {CREATOR_PROGRAM.frames[0].buttonText && (
                  <Button className={"mt-32 w-fit"}>
                    {CREATOR_PROGRAM.frames[0].buttonText}
                  </Button>
                )}
              </div>
            </div>
            <div
              className={
                "inset-x-0 flex items-center justify-between gap-80 text-balance max-md:mt-180 max-md:block md:absolute"
              }
            >
              <div
                className={
                  "aspect-video w-5/9 opacity-0 max-md:mb-48 max-md:hidden max-md:w-full max-md:opacity-100"
                }
              >
                {/*<Media*/}
                {/*  className={"size-full"}*/}
                {/*  autoPlay*/}
                {/*  {...CREATOR_PROGRAM.frames[1].media}*/}
                {/*/>*/}
              </div>

              <div
                className={
                  "flex-1 opacity-0 blur-md max-md:flex max-md:flex-col max-md:items-center max-md:text-center max-md:opacity-100 max-md:blur-none"
                }
                data-creator-content="2"
              >
                {CREATOR_PROGRAM.frames[1].title && (
                  <h2
                    className={"text-[2rem] leading-[1.11em]"}
                    dangerouslySetInnerHTML={{
                      __html: CREATOR_PROGRAM.frames[1].title,
                    }}
                  ></h2>
                )}

                {CREATOR_PROGRAM.frames[1].subtitle && (
                  <p
                    className={"text-body-m mt-24"}
                    dangerouslySetInnerHTML={{
                      __html: CREATOR_PROGRAM.frames[1].subtitle,
                    }}
                  ></p>
                )}

                {CREATOR_PROGRAM.frames[1].buttonText && (
                  <Button className={"mt-32 w-fit"}>
                    {CREATOR_PROGRAM.frames[1].buttonText}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </Container>
      </article>

      {CREATOR_PROGRAM.faqs.length > 0 && (
        <article className={"mt-80 mb-120 max-md:mt-180 max-md:mb-80"}>
          <Container>
            <FaqsModule data={[...CREATOR_PROGRAM.faqs]} />
          </Container>
        </article>
      )}

      <CreatorProgramClient />
    </>
  );
}
