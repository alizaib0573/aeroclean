export type List = {
  heading: string;
  techs: string[];
  description: string;
  videoSrc: string;
};

export const lists: List[] = [
  {
    heading: "Residential AeroClean",
    techs: [
      "Complete system cleaning",
      "Dryer vent cleaning",
      "AC coil cleaning",
      "Filter replacement",
      "Sanitization",
    ],
    description:
      "Comprehensive AeroClean cleaning for your home, removing dust, allergens, and contaminants to ensure cleaner air for your family.",
    videoSrc: "/home/services/0.mp4",
  },
  {
    heading: "Commercial HVAC Services",
    techs: [
      "Large-scale systems",
      "Preventive maintenance",
      "Ductwork repair",
      "Air quality testing",
      "Compliance",
    ],
    description:
      "Professional HVAC maintenance for offices, retail spaces, and commercial buildings. Keep your business environment healthy and efficient.",
    videoSrc: "/home/services/2.mp4",
  },
  {
    heading: "Industrial Cleaning",
    techs: [
      "Factory systems",
      "Warehouse ventilation",
      "Industrial filtration",
      "Heavy-duty cleaning",
      "Safety compliance",
    ],
    description:
      "Specialized cleaning solutions for industrial facilities. We handle complex HVAC systems with expertise and safety protocols.",
    videoSrc: "/home/services/1.mp4",
  },
];
