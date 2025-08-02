import Container from "@/src/components/Container";
import Video from "@/src/components/Video";
import ContentTypeList from "@/src/components/ContentTypeList";

import { MEDIA_CONTENT, MEDIA_KEYS } from "@/src/content";
import Media from "@/src/components/Media";

export default function SecondScreen() {
  return (
    <section
      data-section={"second"}
      className={"pointer-events-none absolute inset-0"}
    >
      <Container className={"flex h-screen items-center justify-center"}>
        <div
          className={
            "flex items-center justify-center gap-16 max-md:flex-col max-md:gap-8"
          }
        >
          <div className={"flex flex-col items-end gap-16 max-md:hidden"}>
            <div
              data-flip-hero="second-item"
              className={"relative h-200 w-250"}
            >
              {MEDIA_KEYS.map((key) => (
                <Media
                  key={"second-video-item-0-" + key}
                  {...MEDIA_CONTENT[key].second.media[0]}
                  contentType={key}
                />
              ))}
            </div>

            <div
              data-flip-hero="second-item"
              className={"relative h-300 w-350"}
            >
              {MEDIA_KEYS.map((key) => (
                <Media
                  key={"second-video-item-1-" + key}
                  {...MEDIA_CONTENT[key].second.media[1]}
                  contentType={key}
                />
              ))}
            </div>
          </div>
          <div
            className={
              "flex w-[31.265625rem] flex-col items-center gap-16 max-md:w-full max-md:gap-8"
            }
          >
            <div
              data-flip-hero="second-item"
              className={"relative flex items-end"}
            >
              {MEDIA_KEYS.map((key) => (
                <div
                  key={"navigation-item-" + key}
                  data-content={key}
                  className={"w-full px-32 max-md:px-0"}
                >
                  <p className={"text-h2 font-bold"}>
                    <em>{MEDIA_CONTENT[key].second.title}</em>
                  </p>
                  <p className={"text-body-m mt-32 max-md:mt-16"}>
                    {MEDIA_CONTENT[key].second.subtitle}
                  </p>
                </div>
              ))}
            </div>

            <div
              data-flip-nav="init-container"
              className={
                "my-32 h-88 w-500 max-md:my-16 max-md:h-64 max-md:w-full"
              }
            >
              <div
                data-flip-nav="item"
                className={
                  "flex h-88 w-500 items-center justify-center max-md:h-64 max-md:w-full"
                }
              >
                <ContentTypeList data-flip-hero="second-item" />
              </div>
            </div>

            <div
              data-flip-hero="container"
              className={
                "z-2 h-300 w-[31.265625rem] max-md:h-150 max-md:w-full"
              }
            ></div>
          </div>
          <div
            className={
              "flex flex-col items-start gap-16 max-md:grid max-md:w-full max-md:grid-cols-2 max-md:grid-rows-[6rem_6rem] max-md:gap-8"
            }
          >
            <div
              data-flip-second={"init-container"}
              className={
                "h-300 w-250 max-md:row-span-2 max-md:h-180 max-md:w-full"
              }
            >
              <div data-flip-second={"item"} className={"size-full"}>
                <div
                  data-flip-hero="second-item"
                  className={"relative size-full"}
                >
                  {MEDIA_KEYS.map((key) => (
                    <Media
                      key={`frame1-media-` + key}
                      {...MEDIA_CONTENT[key].frames[0].media[0]}
                      contentType={key}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div
              className={"relative h-200 w-350 max-md:h-full max-md:w-full"}
              data-flip-hero="second-item"
            >
              {MEDIA_KEYS.map((key) => (
                <Media
                  key={`second-video-item-2-` + key}
                  {...MEDIA_CONTENT[key].second.media[2]}
                  contentType={key}
                />
              ))}
            </div>

            <div
              data-flip-hero="second-item"
              className={"relative h-150 w-250 max-md:h-full max-md:w-full"}
            >
              {MEDIA_KEYS.map((key) => (
                <Media
                  key={`second-video-item-3-` + key}
                  {...MEDIA_CONTENT[key].second.media[3]}
                  contentType={key}
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
