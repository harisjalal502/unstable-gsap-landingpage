import Container from "@/src/components/Container";
import Button from "@/src/components/Button";

export default function CTA() {
  return (
    <section className={"overflow-hidden bg-black"}>
      <Container
        data-gsap="item"
        className={"relative flex min-h-screen items-end max-md:items-center"}
      >
        <div className="absolute top-[50%] left-[50%] flex h-500 w-500 translate-x-[-50%] translate-y-[-50%] items-center justify-center overflow-hidden blur-[100px] max-md:size-250">
          <div
            className="absolute h-500 w-500"
            style={{
              animation: "colorfulBg 8s infinite linear",
              background:
                "conic-gradient(from 0deg, #08f, #f60, #bbffa1, #4c00ff, #ab2666, #09f)",
            }}
          />
        </div>

        <div className="relative w-full pb-200 pl-120 max-md:pb-0 max-md:pl-0">
          <h1 className="max-md:text-display text-[4.5rem] leading-[99%] tracking-[-0.03em]">
            Turn dreams
            <br />
            into <em className="font-dynamic italic">reality</em>
          </h1>
          <div className="mt-40 ml-160 w-full max-w-4xl max-md:mt-32 max-md:ml-0">
            <p className="text-body-l mb-22 font-medium max-md:mb-16">
              All your favorite AI-powered video generation models in one place.
            </p>
            <p className="text-body-m text-white/70">
              Explore our exclusive collection of cutting-edge models, each
              uniquely crafted to bring your vision to life and transform your
              text into breathtaking videos.
            </p>

            <Button className={"mt-40 uppercase max-md:mt-32"} size={"l"}>
              <span>Try now</span>
              <svg
                className={"size-32"}
                width="48"
                height="41"
                viewBox="0 0 48 41"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M27.3778 40.9997L24.696 38.3406L40.5142 22.5452H0.96875V18.727H40.5142L24.696 2.93155L27.3778 0.272461L47.7415 20.6361L27.3778 40.9997Z"
                  fill="white"
                />
              </svg>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
