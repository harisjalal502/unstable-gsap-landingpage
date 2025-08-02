import Container from "@/src/components/Container";
import Media from "@/src/components/Media";
import { MEDIA_CONTENT, MEDIA_KEYS } from "@/src/content";

export default function PrimaryContent() {
  return (
    <article
      data-section={"description"}
      data-content-step={"1"}
      className={"pointer-events-none absolute inset-0"}
    >
      <Container className={"h-full pt-80"}>
        <div
          className={
            "flex h-full items-center justify-between gap-80 px-80 max-md:flex-col max-md:justify-center max-md:gap-16 max-md:px-0"
          }
        >
          <div
            data-section-content={"description"}
            className={
              "relative flex w-full max-w-700 items-center opacity-0 blur-md max-md:max-w-none max-md:items-end"
            }
          >
            {MEDIA_KEYS.map((key) => (
              <div
                key={"content-" + key}
                data-content={key}
                className={"flex items-center max-md:items-end"}
              >
                {MEDIA_CONTENT[key].frames.map(({ title, subtitle }, index) => (
                  <div
                    key={"content-description-" + key + "-" + index}
                    data-step={index + 1}
                  >
                    <h2 className={"text-h2"}>{title}</h2>
                    <p
                      className={
                        "text-body-m mt-42 text-balance opacity-70 max-md:mt-16"
                      }
                    >
                      {subtitle}
                    </p>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className={"max-md:w-full"}>
            <div
              data-frames-video={"1"}
              className={"h-525 w-400 max-md:h-300 max-md:w-full"}
            >
              <div
                data-step="1 2"
                data-flip-second="container"
                className="size-full"
              ></div>
              <div
                data-disable-item
                data-step="3"
                className={"!absolute inset-0"}
              >
                {MEDIA_KEYS.map((key) => (
                  <Media
                    key={"media-content-" + key}
                    {...MEDIA_CONTENT[key].frames[2].media[0]}
                    contentType={key}
                  />
                ))}
              </div>
            </div>

            <div className={"relative flex items-start gap-12"}>
              <div
                data-frames-video={"2"}
                className={
                  "relative mt-12 h-150 w-220 max-md:h-100 max-md:w-auto max-md:flex-1"
                }
              >
                <div data-step="1 2" className={"size-full"}>
                  {MEDIA_KEYS.map((key) => (
                    <Media
                      key={"media-content-item-1-12-" + key}
                      {...MEDIA_CONTENT[key].frames[1].media[0]}
                      contentType={key}
                    />
                  ))}
                </div>

                <div data-step="3" className={"!absolute inset-0 size-full"}>
                  {MEDIA_KEYS.map((key) => (
                    <Media
                      key={"media-content-item-1-3-" + key}
                      {...MEDIA_CONTENT[key].frames[2].media[1]}
                      contentType={key}
                    />
                  ))}
                </div>
              </div>
              <div
                data-frames-video={"2"}
                className={
                  "relative mt-12 h-200 w-168 max-md:h-130 max-md:w-[35%]"
                }
              >
                <div data-step="1 2" className={"size-full"}>
                  {MEDIA_KEYS.map((key) => (
                    <Media
                      key={"media-content-item-2-12-" + key}
                      {...MEDIA_CONTENT[key].frames[1].media[1]}
                      contentType={key}
                    />
                  ))}
                </div>

                <div data-step="3" className={"inset-0 size-full"}>
                  {MEDIA_KEYS.map((key) => (
                    <Media
                      key={"media-content-item-2-3-" + key}
                      {...MEDIA_CONTENT[key].frames[2].media[2]}
                      contentType={key}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </article>
  );
}
