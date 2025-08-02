export default function PricingHeader() {
  return (
    <section className="mb-48 flex flex-col items-center gap-3">
      <h1 className="header-fancy max-md:text-display text-center text-[5rem] font-semibold">
        UnstableML Plans
      </h1>
      <p className="text-body-m mt-16 w-2/3 text-center font-normal text-[#FFFFFFCC]">
        Take your creativity to new heights with faster and more generations
      </p>

      <a
        href="mailto:samit.manjunath@unstableml.com"
        className="max-md:text-body-m mt-32 flex h-40 items-center gap-8 rounded-2xl bg-[#0a1a2f] px-20 text-lg font-medium text-[#2196f3] transition-colors duration-300 hover:bg-[#13294b]"
      >
        <svg
          stroke="currentColor"
          fill="none"
          strokeWidth="2"
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="size-20"
          height="1em"
          width="1em"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          ></path>
        </svg>
        <span>Contact us for an Enterprise plan</span>
        <svg
          stroke="currentColor"
          fill="none"
          strokeWidth="1.5"
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={"size-16"}
          height="1em"
          width="1em"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25"
          ></path>
        </svg>
      </a>
    </section>
  );
}
