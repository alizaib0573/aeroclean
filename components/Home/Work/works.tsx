export type WorkDetail =
  | {
      heading: string;
      description: string;
      imgSrc: string;
      isPlayActive: true;
      videoSrc: string;
    }
  | {
      heading: string;
      description: string;
      imgSrc: string;
      isPlayActive: false;
    };

export type Work = {
  heading: string;
  subheading: string;
  description: string;
  imgSrc: string;
  gradient: { to: string; from: string };
  marqueeColor: string;
  details: WorkDetail[];
};

export const works: Work[] = [
  {
    heading: "Residential",
    subheading: "Clean Homes, Happy Families",
    description:
      "Complete AeroClean cleaning for homes of all sizes. We remove dust, allergens, and contaminants, giving your family cleaner, healthier air to breathe every day.",
    imgSrc: "/home/work/tech-main-1.jpg",
    marqueeColor: "#ffffff",
    gradient: { to: "#7427ff", from: "#002aff" },
    details: [
      {
        heading: "Single Family Homes",
        description: "",
        imgSrc: "/home/work/tech-detail-1-1.jpg",
        isPlayActive: true,
        videoSrc: "/work/video/sprite.mp4",
      },
      {
        heading: "Apartments",
        description: "",
        imgSrc: "/home/work/tech-detail-1-2.jpg",
        isPlayActive: true,
        videoSrc: "/work/video/addidas.mp4",
      },
      {
        heading: "Townhouses",
        description: "",
        imgSrc: "/home/work/tech-detail-1-3.jpg",
        isPlayActive: true,
        videoSrc: "/work/video/lotte.mp4",
      },
      {
        heading: "Luxury Homes",
        description: "",
        imgSrc: "/home/work/tech-detail-1-4.jpg",
        isPlayActive: true,
        videoSrc: "/work/video/cloudcastle.mp4",
      },
    ],
  },
  {
    heading: "Commercial",
    subheading: "Healthy Workspaces",
    description:
      "Professional AeroClean services for offices, retail spaces, and commercial buildings. Maintain a healthy environment for your employees and customers.",
    imgSrc: "/home/work/new-normal-main-1.jpg",
    marqueeColor: "#000000",
    gradient: { to: "#d6fe51", from: "#68d840" },
    details: [
      {
        heading: "Office Buildings",
        description: "",
        imgSrc: "/home/work/new-normal-detail-1-1.jpg",
        isPlayActive: true,
        videoSrc: "/work/video/dron.mp4",
      },
      {
        heading: "Restaurants",
        description: "",
        imgSrc: "/home/work/new-normal-detail-1-2.jpg",
        isPlayActive: true,
        videoSrc: "/work/video/meta.mp4",
      },
      {
        heading: "Medical Facilities",
        description: "",
        imgSrc: "/home/work/new-normal-detail-1-3.jpg",
        isPlayActive: false,
      },
      {
        heading: "Warehouses",
        description: "",
        imgSrc: "/home/work/new-normal-detail-1-4.jpg",
        isPlayActive: true,
        videoSrc: "/work/video/exchange.mp4",
      },
    ],
  },
];
