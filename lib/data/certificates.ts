export interface Certificate {
  title: string;
  issuer: string;
  date: string;
  description: string;
  image: string;
  width: number;
  height: number;
}

export const certificates: Certificate[] = [
  {
    title: "V STEAM & Sports Summer Camp",
    issuer: "Habib Public School",
    date: "July 2019",
    description:
      "Certificate of Appreciation for the V STEAM & Sports Summer Camp — recognizing early creativity, critical thinking, and collaboration.",
    image: "/images/certificates/digital-summer-camp.jpeg",
    width: 1509,
    height: 1058,
  },
  {
    title: "Elevate 2.0 — NextGen Web Hackathon",
    issuer: "Habib Girls' School",
    date: "November 2025",
    description:
      "Certificate of Participation in the Inter-School Competition Elevate 2.0, competing in the NextGen Web Hackathon category.",
    image: "/images/certificates/hackathon.jpeg",
    width: 1500,
    height: 1066,
  },
  {
    title: "Outstanding Performance Shield",
    issuer: "Tuition Solution Center",
    date: "February 2026",
    description:
      "Awarded for outstanding performance in the Skills-Oriented Training Program — recognized for creativity and growth throughout the course.",
    image: "/images/certificates/trophy-six-month-course.jpeg",
    width: 1199,
    height: 1600,
  },
  {
    title: "Skills-Oriented Training Program",
    issuer: "IT Solution Center · Tuition Solution Center",
    date: "April 2026",
    description:
      "Certificate of Completion covering web design fundamentals, graphic design basics, Bootstrap, HTML/CSS/JavaScript, and an introduction to AI.",
    image: "/images/certificates/six-month-course.jpeg",
    width: 1500,
    height: 1066,
  },
];
