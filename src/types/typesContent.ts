export enum ContentTypes {
  UGC = "ugc",
  Video = "video",
  Image = "image",
  Enhance = "enhance",
}

export type Media = {
  src: string;
  autoPlay?: boolean;
  withAudio?: boolean;
  contentType?: ContentTypes;
  objectContain?: boolean;
};

export type Content = {
  hero: {
    media: Media;
  };

  second: {
    title: string;
    subtitle: string;
    media: [Media, Media, Media, Media];
  };

  frames: Array<{
    title: string;
    subtitle: string;
    media: Array<Media>;
  }>;
};

export type Prompt = {
  text: string;
  media: Pick<Media, "src">;
};

export type GallerySlide = {
  title: string;
  subtitle: string;
  media: Media;
};

export type Gallery = {
  tags: Array<{
    title: string;
    setTo: string;
  }>;
  slides: Array<GallerySlide>;
};

export type CreatorProgram = {
  hero: {
    title: string;
    subtitle?: string;
    buttonText?: string;
  };
  frames: Array<{
    media?: Pick<Media, "src">;
    title?: string;
    subtitle?: string;
    buttonText?: string;
  }>;
  faqs: Array<{
    question: string;
    answer: string;
  }>;
};
