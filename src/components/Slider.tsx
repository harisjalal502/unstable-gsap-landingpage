import Video from "@/src/components/Video";

import { GALLERY } from "@/src/content";
import Media from "@/src/components/Media";

export default function Slider() {
  return (
    <div
      data-carousel-current-step="1"
      className="relative z-1 flex h-full w-screen items-center overflow-hidden py-120 max-md:py-80"
    >
      <div
        className={
          "absolute top-120 right-120 z-1 w-500 text-right text-[4.5rem] leading-[1.1em] font-bold text-balance max-md:inset-x-20 max-md:top-80 max-md:w-auto max-md:text-[3rem]"
        }
      >
        {GALLERY.tags.map(({ title, setTo }, index) => (
          <h3
            key={"carousel-tag-" + index}
            className={index != 0 ? "inset-x-0 top-0" : ""}
            data-carousel-step={setTo}
          >
            <em>{title}</em>
          </h3>
        ))}
      </div>

      <div
        data-magnetic-circle
        className="carousel relative w-full cursor-none!"
      >
        <div className="carousel-track flex items-center gap-80 will-change-transform">
          {GALLERY.slides.map(({ media }, index) => (
            <div
              key={"carousel-media-" + index}
              className="slide flex size-800 min-w-800 origin-center items-center justify-center max-md:size-[calc(100vw-2.5rem)] max-md:max-w-[calc(100vw-2.5rem)] max-md:min-w-[calc(100vw-2.5rem)]"
            >
              <Media
                className={"block h-max max-h-full w-max max-w-full"}
                objectContain
                {...media}
              />
            </div>
          ))}
        </div>
      </div>

      <div
        className={
          "absolute bottom-120 left-120 z-1 w-500 text-balance max-md:inset-x-20 max-md:bottom-80 max-md:w-auto"
        }
      >
        {GALLERY.slides.map(({ title, subtitle }, index) => (
          <div
            key={"carousel-description-" + index}
            data-carousel-step={index + 1}
            className={index != 0 ? "inset-x-0 bottom-0" : ""}
          >
            <h3 className={"text-display mb-12 font-bold"}>
              <em>{title}</em>
            </h3>
            <p className={"text-body-m"}>{subtitle}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
