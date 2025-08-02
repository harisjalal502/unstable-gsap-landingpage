export default function Video({
  src,
  capture,
  objectContain,
  className = "",
  autoPlay = false,
  ...props
}: {
  autoPlay?: boolean;
  capture?: string;
  objectContain?: boolean;
  src: string | string[];
  className?: string;
}) {
  const mediaContent = ["image", "video", "ugc", "enhance"];

  return (
    <div
      {...props}
      data-gsap="item"
      className={`video-wrapper rounded-13 relative overflow-hidden ${className}`}
    >
      {capture && (
        <p className={"text-body-l absolute inset-x-16 top-16 italic"}>
          {capture}
        </p>
      )}
      {typeof src === "string" ? (
        <video
          {...(autoPlay
            ? {
                autoPlay,
                src: src,
              }
            : {
                "data-video-src": src,
              })}
          muted
          loop
          playsInline
          className={`video-element rounded-13 block size-full ${
            objectContain ? "object-contain" : "object-cover"
          }`}
        />
      ) : (
        src.map((src, index) => (
          <video
            key={index}
            data-media={mediaContent[index]}
            playsInline
            muted
            loop
            {...(autoPlay
              ? {
                  autoPlay,
                  src: src,
                }
              : {
                  "data-video-src": src,
                })}
            className={`video-element rounded-13 block size-full ${
              objectContain ? "object-contain" : "object-cover"
            }`}
          />
        ))
      )}
    </div>
  );
}
