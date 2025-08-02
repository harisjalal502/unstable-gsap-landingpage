import {
  ContentTypes,
  Content,
  Media,
  Gallery,
  Prompt,
  CreatorProgram,
  GallerySlide,
} from "@/src/types/typesContent";

const MEDIA_PATH = "/assets/content";

const HERO = {
  title: "AI Avatars that showcase your product for standout UGC",
  buttonText: "Create Your Avatar",
};
const MEDIA_CONTENT: Record<ContentTypes, Content> = {
  [ContentTypes.UGC]: {
    hero: {
      media: {
        src: `${MEDIA_PATH}/${ContentTypes.UGC}/hero/hero.mp4`,
        // src: "/assets/opengraph-image.png",
        autoPlay: true,
      },
    },
    second: {
      title: "UGC",
      subtitle:
        "Create up to 5 minutes of UGC content with our AI avatars that can hold or wear your products. You can even clone your own voice with just a 10 second recording.",
      media: [
        {
          src: `${MEDIA_PATH}/${ContentTypes.UGC}/second/second_1.mp4`,
          withAudio: true,
        },
        {
          src: `${MEDIA_PATH}/${ContentTypes.UGC}/second/second_2.mp4`,
          withAudio: true,
        },
        {
          src: `${MEDIA_PATH}/${ContentTypes.UGC}/second/second_3.mp4`,
          withAudio: true,
        },
        {
          src: `${MEDIA_PATH}/${ContentTypes.UGC}/second/second_4.mp4`,
          withAudio: true,
        },
      ],
    },
    frames: [
      {
        title: "Instant Doppelgänger",
        subtitle:
          "Clone your face and voice in seconds, simply upload a photo and a 10 second voice clip to completely clone yourself or anyone for that matter to create 5 minute long talking AI avatars",
        media: [
          {
            src: `${MEDIA_PATH}/${ContentTypes.UGC}/frame1/frame1.mp4`,
            withAudio: true,
          },
        ],
      },
      {
        title: "Product Handling",
        subtitle:
          "Have your avatar naturally grip, showcase, and pitch any item—whether it's a sleek gadget or boutique goods—complete with realistic gestures and contextual staging",
        media: [
          {
            src: `${MEDIA_PATH}/${ContentTypes.UGC}/frame2/frame2_1.mp4`,
            withAudio: true,
          },
          {
            src: `${MEDIA_PATH}/${ContentTypes.UGC}/frame2/frame2_2.mp4`,
            withAudio: true,
          },
        ],
      },
      {
        title: "Natural Expressions",
        subtitle:
          "Need extra charm? Drop in any of 20+ non-verbal cues - laughs, sighs, gasps, cry, clap - to make the avatar feel truly alive. All these expression get perfectly cloned from your voice and lip sycned to your character. ",
        media: [
          {
            src: `${MEDIA_PATH}/${ContentTypes.UGC}/frame3/frame3_1.mp4`,
            withAudio: true,
          },
          {
            src: `${MEDIA_PATH}/${ContentTypes.UGC}/frame3/frame3_2.mp4`,
            withAudio: true,
          },
          {
            src: `${MEDIA_PATH}/${ContentTypes.UGC}/frame3/frame3_3.mp4`,
            withAudio: true,
          },
        ],
      },
    ],
  },
  [ContentTypes.Video]: {
    hero: {
      media: {
        src: `${MEDIA_PATH}/${ContentTypes.Video}/hero/hero.mp4`,
        autoPlay: true,
      },
    },
    second: {
      title: "Video",
      subtitle:
        "Generate suplmental B-Roll content for your products, with any of the best diffusion models available including Veo 3, Kling, Hailuo, Pika, Luma, Runway and more.",
      media: [
        {
          src: `${MEDIA_PATH}/${ContentTypes.Video}/second/second_1.mp4`,
          // withAudio: true,
        },
        {
          src: `${MEDIA_PATH}/${ContentTypes.Video}/second/second_2.mp4`,
          // withAudio: true,
        },
        {
          src: `${MEDIA_PATH}/${ContentTypes.Video}/second/second_3.mp4`,
          // withAudio: true,
        },
        {
          src: `${MEDIA_PATH}/${ContentTypes.Video}/second/second_4.mp4`,
          // withAudio: true,
        },
      ],
    },
    frames: [
      {
        title: "Generate Videos from any Input",
        subtitle:
          "Create videos from images, text prompts, or even existing footage. Upload a single image or a series of images and let our model generate a video that brings your vision to life",
        media: [
          {
            src: `${MEDIA_PATH}/${ContentTypes.Video}/frame1/frame1.mp4`,
            withAudio: true,
          },
        ],
      },
      {
        title: "Audio-Driven Video Generation",
        subtitle:
          "All videos are automatically generated with audio that matches the visuals, ensuring a cohesive and engaging viewing experience",
        media: [
          {
            src: `${MEDIA_PATH}/${ContentTypes.Video}/frame2/frame2_1.mp4`,
            withAudio: true,
          },
          {
            src: `${MEDIA_PATH}/${ContentTypes.Video}/frame2/frame2_2.mp4`,
            withAudio: true,
          },
        ],
      },
      {
        title: "Video Editing & Enhancement",
        subtitle:
          "Upload your own videos and describe the edits you want, from color grading to adding effects, characters, backgrounds and other elements, and let our AI enhance your footage with precision",
        media: [
          {
            src: `${MEDIA_PATH}/${ContentTypes.Video}/frame3/frame3_1.mp4`,
          },
          {
            src: `${MEDIA_PATH}/${ContentTypes.Video}/frame3/frame3_2.mp4`,
          },
          {
            src: `${MEDIA_PATH}/${ContentTypes.Video}/frame3/frame3_3.mp4`,
          },
        ],
      },
    ],
  },
  [ContentTypes.Image]: {
    hero: {
      media: {
        src: `${MEDIA_PATH}/${ContentTypes.Image}/hero/hero.mp4`,
        autoPlay: true,
      },
    },
    second: {
      title: "Image",
      subtitle:
        "Create stunning images for your products and Avatars using the latest models like Imagen4, Flux, Ideogram, Photon and more.",
      media: [
        {
          src: `${MEDIA_PATH}/${ContentTypes.Image}/second/second_1.webp`,
        },
        {
          src: `${MEDIA_PATH}/${ContentTypes.Image}/second/second_2.webp`,
        },
        {
          src: `${MEDIA_PATH}/${ContentTypes.Image}/second/second_3.webp`,
        },
        {
          src: `${MEDIA_PATH}/${ContentTypes.Image}/second/second_4.webp`,
        },
      ],
    },
    frames: [
      {
        title: "Generate High Quality Images",
        subtitle:
          "Generate images in any aspect ratio or resolution, effortlessly blend multiple visuals, upload style or character references, and refine every detail with powerful editing tools. With UnstableML, the creative possibilities are limitless",
        media: [
          {
            src: `${MEDIA_PATH}/${ContentTypes.Image}/frame1/frame1.webp`,
            // withAudio: true,
          },
        ],
      },
      {
        title: "Pre Set Styles & Artistic Filters",
        subtitle:
          "Pick from photorealistic, cartoonish, or bespoke artistic presets to match your brand's vibe and generate high quality images",
        media: [
          {
            src: `${MEDIA_PATH}/${ContentTypes.Image}/frame2/frame2_1.webp`,
            // withAudio: true,
          },
          {
            src: `${MEDIA_PATH}/${ContentTypes.Image}/frame2/frame2_2.webp`,
            // withAudio: true,
          },
        ],
      },
      {
        title: "Background Removal & Image Editing",
        subtitle:
          "Edit images with precision: remove backgrounds, add text, characters, elements or even other images",
        media: [
          {
            src: `${MEDIA_PATH}/${ContentTypes.Image}/frame3/frame3_1.webp`,
            // withAudio: true,
          },
          {
            src: `${MEDIA_PATH}/${ContentTypes.Image}/frame3/frame3_2.webp`,
            // withAudio: true,
          },
          {
            src: `${MEDIA_PATH}/${ContentTypes.Image}/frame3/frame3_3.webp`,
            // withAudio: true,
          },
        ],
      },
    ],
  },
  [ContentTypes.Enhance]: {
    hero: {
      media: {
        src: `${MEDIA_PATH}/${ContentTypes.Enhance}/hero/hero.mp4`,
        autoPlay: true,
      },
    },
    second: {
      title: "Enhance",
      subtitle:
        "Upscale your AI avatars, videos, and images to 4K resolution and 120 FPS. Even remove AI artifacts from your videos and images with our enhancement tools.",
      media: [
        {
          src: `${MEDIA_PATH}/${ContentTypes.Enhance}/second/second_1.mp4`,
        },
        {
          src: `${MEDIA_PATH}/${ContentTypes.Enhance}/second/second_2.mp4`,
        },
        {
          src: `${MEDIA_PATH}/${ContentTypes.Enhance}/second/second_3.mp4`,
        },
        {
          src: `${MEDIA_PATH}/${ContentTypes.Enhance}/second/second_4.mp4`,
        },
      ],
    },
    frames: [
      {
        title: "4K Upscaling",
        subtitle:
          "Take any image or video to 4K resolution while keeping natural skin tones, fine lines, and subtle expressions even as resolution soars",
        media: [
          {
            src: `${MEDIA_PATH}/${ContentTypes.Enhance}/frame1/frame1.mp4`,
          },
        ],
      },
      {
        title: "Noise & Artifact Removal",
        subtitle:
          "A lot of AI video and images suffer from artifacts like janus, morphing, and other unwanted effects. Our enhancer removes them all!",
        media: [
          {
            src: `${MEDIA_PATH}/${ContentTypes.Enhance}/frame2/frame2_1.mp4`,
          },
          {
            src: `${MEDIA_PATH}/${ContentTypes.Enhance}/frame2/frame2_2.mp4`,
          },
        ],
      },
      {
        title: "Reimagine Images",
        subtitle:
          "With UnstableML's image enhance you can also remake and even modify your images as you increase their resolution and clarity",
        media: [
          {
            src: `${MEDIA_PATH}/${ContentTypes.Enhance}/frame3/frame3_1.mp4`,
          },
          {
            src: `${MEDIA_PATH}/${ContentTypes.Enhance}/frame3/frame3_2.webp`,
          },
          {
            src: `${MEDIA_PATH}/${ContentTypes.Enhance}/frame3/frame3_3.webp`,
          },
        ],
      },
    ],
  },
};

const PROMPT: Prompt[] = [
  {
    media: { src: "/assets/content/prompt-bar/image_1.webp" },
    text: `Hey everyone! Check out these new wireless earbuds—feel the snug fit, hear the crystal-clear bass, and see how sleek they look in your hand!`,
  },
  {
    media: { src: "/assets/content/prompt-bar/image_2.webp" },
    text: `What's up, guys? Just got this self-cleaning water bottle—watch how the LED kicks on, then take a sip for that fresh taste anywhere!`,
  },
  {
    media: { src: "/assets/content/prompt-bar/image_3.webp" },
    text: `Hey, beauty lovers—peep this new vitamin C serum! Look at how it glides on, absorbs in seconds, and leaves your skin lit from within.`,
  },
  {
    media: { src: "/assets/content/prompt-bar/image_4.webp" },
    text: ` Yo, check this out—I'm unboxing the latest gaming controller: feels buttery smooth in my hands, triggers click just right, and those RGB lights? Chef's kiss.`,
  },
  {
    media: { src: "/assets/content/prompt-bar/image_5.webp" },
    text: `Morning, everyone! Meet my secret weapon for perfect pancakes—this nonstick skillet heats evenly, flips like a dream, and cleans up in two seconds.`,
  },
];
const GALLERY: Gallery = {
  tags: [
    {
      title: "Product Demos",
      setTo: "1",
    },
    {
      title: "Tutorials",
      setTo: "2",
    },
    {
      title: "Enterprise Training",
      setTo: "3",
    },
    {
      title: "Video Message",
      setTo: "4",
    },
  ],
  slides: [
    {
      title: "UGC",
      subtitle:
        "Platform-ready Avatar videos that hold and talk about your product for TikTok, Reels, Shorts, and more, no cameras required.",
      media: {
        src: `${MEDIA_PATH}/gallery/gallery_1.mp4`,
        withAudio: true,
      },
    },
    {
      title: "Remove Background",
      subtitle:
        "Drop in videos, screen-captures, or demo footage behind the talking avatar - perfect for step-by-step tutorials.",
      media: {
        src: `${MEDIA_PATH}/gallery/gallery_2.mp4`,
        withAudio: true,
      },
    },
    {
      title: "Natural Expressions",
      subtitle:
        "From laughs and sighs to burps, mumbles, and more - 20+ non-verbal cues make every avatar feel alive.",
      media: {
        src: `${MEDIA_PATH}/gallery/gallery_3.mp4`,
        withAudio: true,
      },
    },
    {
      title: "Clone anybodys face and voice",
      subtitle:
        "One photo and 10s of audio create a talking double—yours or even a celebrity's.",
      media: {
        src: `${MEDIA_PATH}/gallery/gallery_4.mp4`,
        withAudio: true,
      },
    },
  ],
};

const CREATOR_PROGRAM: CreatorProgram = {
  hero: {
    title: "Creator Program",
    subtitle:
      "Eligible partners who have been selected will receive a 20–30 % share of the monthly revenue attributable to customers who used their partner code at checkout.",
    buttonText: "Apply Now",
  },
  frames: [
    {
      media: { src: `${MEDIA_PATH}/${ContentTypes.UGC}/hero/hero.mp4` },
      title: `Benefits of joining the <em>UnstableML</em> Creator Program`,
      subtitle: `Creators in the program get exclusive early access to new features, co-marketing support, and a real-time performance dashboard. Dedicated onboarding, account management, and an active creator community to ensure they have the tools and connections to grow their audience and earnings.`,
      buttonText: "",
    },
    {
      title: `Lets Grow Together!`,
      subtitle: ``,
      buttonText: "Apply Now",
    },
  ],
  faqs: [
    {
      question: "How much commission do creators earn?",
      answer:
        "Eligible partners who have been selected will receive a 20-30% share of the monthly revenue attributable to customers who used their partner code at checkout. The exact percentage depends on your performance tier and partnership level.",
    },

    {
      question: "How do I track my performance and earnings?",
      answer:
        "You'll have access to a real-time performance dashboard that shows detailed analytics including referral conversions, commission earnings, customer acquisition metrics, and other key performance indicators to help you optimize your strategy.",
    },
    {
      question: "What are the requirements to join?",
      answer:
        "We look for creators with engaged audiences who align with our brand values. While there's no strict follower requirement, we prioritize quality content, authentic engagement, and creators who can effectively showcase AI avatar technology to their audience.",
    },
    {
      question: "How often are commissions paid out?",
      answer:
        "Commission payments are processed monthly for the previous month's earnings. You'll receive detailed statements through your performance dashboard, and payments are sent via your preferred payment method on file.",
    },
    {
      question: "Is there a minimum payout threshold?",
      answer:
        "Yes, there's a minimum payout threshold to ensure efficient processing. The exact amount will be specified in your partnership agreement once you're accepted into the program.",
    },
    {
      question: "Can I promote UnstableML on any platform?",
      answer:
        "You can promote UnstableML across most major platforms including social media, YouTube, blogs, and websites. We'll provide platform-specific guidelines and best practices to help you maximize your success on each channel.",
    },
  ],
};

const MEDIA_KEYS = Object.keys(MEDIA_CONTENT) as ContentTypes[];

export { HERO, MEDIA_KEYS, MEDIA_CONTENT, PROMPT, GALLERY, CREATOR_PROGRAM };
