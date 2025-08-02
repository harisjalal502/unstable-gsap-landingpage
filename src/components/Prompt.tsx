import Video from "@/src/components/Video";
import { PROMPT } from "@/src/content";
import Media from "@/src/components/Media";

export default function Prompt({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      {/*<div className="absolute top-[110%] left-1/2 -z-2 flex h-500 w-1000 -translate-x-1/2 items-center justify-center overflow-hidden blur-2xl max-md:top-1/2 max-md:h-40 max-md:w-2/4 max-md:-translate-y-1/2">*/}
      {/*  <div*/}
      {/*    className="absolute size-full"*/}
      {/*    style={{*/}
      {/*      background: "conic-gradient(from 0deg, white)",*/}
      {/*    }}*/}
      {/*  />*/}
      {/*</div>*/}

      <div
        data-gradient
        className="absolute top-2/3 left-[50%] -z-2 flex h-500 w-500 translate-x-[-50%] items-center justify-center overflow-hidden blur-[100px] max-md:bottom-[-15%] max-md:h-250 max-md:w-250"
      >
        <div
          className="absolute size-300"
          style={{
            animation: "colorfulBg 8s infinite linear",
            background:
              "conic-gradient(from 0deg, #08f, #f60, #bbffa1, #4c00ff, #ab2666, #09f)",
          }}
        />
      </div>

      <div
        className={`relative flex items-center justify-between gap-16 rounded-xl border border-white/5 bg-zinc-900/100 p-8 backdrop-blur-xl`}
      >
        <div
          data-video-list={"container"}
          className={"relative z-1 mr-16 h-100 w-80 min-w-80 max-md:mr-16"}
        >
          {PROMPT.map(({ media }, index) => (
            <Media
              autoPlay
              data-video-list={"item"}
              key={`video-list-media-${index}`}
              className={"border-gray !absolute inset-0 border-1"}
              {...media}
            />
          ))}
        </div>

        <div
          className={
            "bg-black/30 group/input relative z-1 flex h-100 w-full flex-1 items-start justify-between gap-16 place-self-center overflow-hidden rounded-xl p-12 text-[1rem] font-[500] leading-[125%] max-lg:col-span-2 max-lg:max-w-none max-md:h-100 max-md:py-12 max-md:text-[0.75rem]"
          }
        >
          <textarea
            maxLength={250}
            className={
              "absolute inset-0 resize-none border-none bg-none p-12 opacity-0 duration-300 outline-none focus:opacity-100"
            }
          ></textarea>

          <p
            data-gsap-prompt={"container"}
            className={
              "pointer-events-none relative flex flex-1 items-start justify-start duration-300 group-has-[textarea:focus]/input:opacity-0"
            }
          >
            {PROMPT.map(({ text }, index) => (
              <span
                key={`video-list-text-${index}`}
                data-gsap-prompt={"item"}
                className={"absolute"}
              >
                {text}
              </span>
            ))}
          </p>
        </div>

        <a
          className={
            "flex size-40 items-center justify-center gap-12 self-end rounded-xl bg-white/80 text-[1rem] font-bold text-black/90 transition-opacity duration-300 hover:opacity-70 max-md:hidden"
          }
          href="https://app.unstableml.com"
        >
          <div className={"size-20 min-w-20"}>
            <svg
              className={"size-full"}
              viewBox="0 0 20 20"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M8.99992 16V6.41407L5.70696 9.70704C5.31643 10.0976 4.68342 10.0976 4.29289 9.70704C3.90237 9.31652 3.90237 8.6835 4.29289 8.29298L9.29289 3.29298L9.36907 3.22462C9.76184 2.90427 10.3408 2.92686 10.707 3.29298L15.707 8.29298L15.7753 8.36915C16.0957 8.76192 16.0731 9.34092 15.707 9.70704C15.3408 10.0732 14.7618 10.0958 14.3691 9.7754L14.2929 9.70704L10.9999 6.41407V16C10.9999 16.5523 10.5522 17 9.99992 17C9.44764 17 8.99992 16.5523 8.99992 16Z"></path>
            </svg>
          </div>
        </a>
      </div>
    </div>
  );
}
