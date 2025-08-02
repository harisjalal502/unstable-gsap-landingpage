export default function Footer() {
  return (
    <footer className={"bg-black"}>
      <div
        className={
          "flex items-center justify-between gap-80 px-32 py-24 max-md:flex-col max-md:gap-32 max-md:px-0 max-md:py-48"
        }
      >
        <p
          className={
            "text-[13.75rem] text-white max-md:text-center max-md:text-[5rem]"
          }
        >
          <strong>unstable</strong>
        </p>
        <nav
          className={
            "text-body-m flex flex-col items-stretch text-white max-md:text-center [&_a]:border-white/20 [&_a]:px-5 [&_a]:py-8 [&_a]:opacity-60 [&_a]:duration-300 [&_a:hover]:opacity-100 [&_a:not(:last-child)]:border-b"
          }
        >
          <a href="mailto:support@unstableml.com">Contact Us</a>
          <a href="https://discord.com/invite/DRYFPfmAsD" target={"_blank"}>
            Community
          </a>
          <a href="https://www.tiktok.com/@unstableml.com" target={"_blank"}>
            TikTok
          </a>
          <a href="https://www.instagram.com/unstableml/" target={"_blank"}>
            Instagram
          </a>
          <a href="https://www.youtube.com/@UnstableML" target={"_blank"}>
            YouTube
          </a>
          <a href="/terms-and-conditions" target={"_blank"}>
            Terms of Service
          </a>
          <a href="/privacy-policy" target={"_blank"}>
            Privacy Policy
          </a>
        </nav>
      </div>
    </footer>
  );
}
