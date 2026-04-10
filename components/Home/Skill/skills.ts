export type Skill = {
  id: string;
  title: string;
  description: string;
  imgUrl: string;
};

export const skills: Skill[] = [
  {
    id: "01",
    title: "Experience",
    description:
      "Over 15 years of professional AeroClean cleaning experience. Our certified technicians have cleaned thousands of systems across residential and commercial properties.",
    imgUrl: "/home/skill/bento3.webp",
  },
  {
    id: "02",
    title: "Certification",
    description:
      "All our technicians are fully certified and trained. We follow NADCA standards and industry best practices for thorough, professional cleaning.",
    imgUrl: "/home/skill/creative-web-design.webp",
  },
  {
    id: "03",
    title: "Satisfaction",
    description:
      "We guarantee your satisfaction with every service. If you're not completely happy with our work, we'll make it right - no questions asked.",
    imgUrl: "/home/skill/back-end.webp",
  },
];
